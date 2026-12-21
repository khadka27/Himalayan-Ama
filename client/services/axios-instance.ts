import axios from "axios";
import Cookies from "js-cookie";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";

const axiosInstance = axios.create({
  baseURL: BACKEND,
  headers: {
    "ngrok-skip-browser-warning": "true",
    "Content-Type": "application/json",
  },
  validateStatus: () => true,
});

// In the browser, attach the admin token (if signed in) to every API call that doesn't set its own.
// Public endpoints ignore it; staff-only endpoints require it.
axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== "undefined" && !config.headers.Authorization) {
    const token = Cookies.get("auth_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// An expired or revoked session on an admin page sends the user back to sign in.
axiosInstance.interceptors.response.use((response) => {
  if (
    response.status === 401 &&
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/admin/dashboard")
  ) {
    Cookies.remove("auth_token");
    window.location.href = "/admin/login";
  }
  return response;
});

export default axiosInstance;
