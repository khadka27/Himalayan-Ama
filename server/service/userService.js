const jwt = require("jsonwebtoken")
const User = require("../model/Users")
const { str, isEmail, isObjectId } = require("../util/security")

const {
    hashPassword,
    comparePassword,
} = require("../util/hashing");

// Used to keep response time similar whether or not the email exists.
const DUMMY_HASH = require("bcryptjs").hashSync(require("crypto").randomBytes(16).toString("hex"), 12);
const GENERIC_LOGIN_ERROR = { success: false, message: "That email and password don't match." };

exports.login = async (user) => {
    const email = str(user && user.email, 254).toLowerCase();
    const password = typeof (user && user.password) === "string" ? user.password : "";
    if (!email || !password || password.length > 200) return GENERIC_LOGIN_ERROR;

    const existingUser = await User.findOne({ email }).select("+password");
    const ok = await comparePassword(password, existingUser ? existingUser.password : DUMMY_HASH);
    if (!existingUser || !ok) return GENERIC_LOGIN_ERROR;
    if (!existingUser.isActive) return { success: false, message: "This account has been deactivated." };

    const token = jwt.sign(
        { id: existingUser.id, role: existingUser.role },
        process.env.JWT_SECRET,
        { algorithm: "HS256", expiresIn: process.env.JWT_TIMEOUT || "7d" }
    );

    return {
        success: true,
        message: "Logged in successfully",
        token,
        user: { id: existingUser.id, userName: existingUser.userName, email: existingUser.email, role: existingUser.role },
        redirect: "/admin/dashboard",
    };
};

// User Management Functions (Super Admin Only)
exports.getAllUsers = () => User.find({}).select("-password");

exports.getUser = (id) => (isObjectId(id) ? User.findById(id).select("-password") : null);

const ROLES = ["admin", "super"];

function validateNewPassword(pw) {
    if (typeof pw !== "string" || pw.length < 10 || pw.length > 200) return "Password must be at least 10 characters.";
    return null;
}

exports.addUser = async (userData) => {
    try {
        const userName = str(userData.userName, 80);
        const email = str(userData.email, 254).toLowerCase();
        const role = ROLES.includes(userData.role) ? userData.role : "admin";
        if (!userName) return { success: false, message: "Name is required." };
        if (!isEmail(email)) return { success: false, message: "Enter a valid email address." };
        const pwError = validateNewPassword(userData.password);
        if (pwError) return { success: false, message: pwError };
        userData = { ...userData, userName, email, role };

        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) return { success: false, message: "An account with that email already exists." };

        const hashedPassword = await hashPassword(userData.password, 12);

        const newUser = new User({
            userName: userData.userName,
            email: userData.email,
            password: hashedPassword,
            role: userData.role
        });

        await newUser.save();
        return { success: true, message: "User created successfully" };
    } catch (err) {
        console.log(err.message);
        return { success: false, message: "Error while creating user" };
    }
}

exports.updateUser = async (userData) => {
    try {
        if (!isObjectId(userData._id)) return { success: false, message: "User doesn't exist" };
        const existingUser = await User.findById(userData._id);
        if (!existingUser) return { success: false, message: "User doesn't exist" };

        const userName = str(userData.userName, 80);
        const email = str(userData.email, 254).toLowerCase();
        if (userName) existingUser.userName = userName;
        if (email) {
            if (!isEmail(email)) return { success: false, message: "Enter a valid email address." };
            existingUser.email = email;
        }
        if (userData.role !== undefined) {
            if (!ROLES.includes(userData.role)) return { success: false, message: "Invalid role." };
            existingUser.role = userData.role;
        }

        // Only update password if provided
        if (userData.password) {
            const pwError = validateNewPassword(userData.password);
            if (pwError) return { success: false, message: pwError };
            existingUser.password = await hashPassword(userData.password, 12);
        }

        await existingUser.save();
        return { success: true, message: "User updated successfully" };
    } catch (err) {
        console.log(err.message);
        return { success: false, message: "Error while updating user" };
    }
}

exports.deleteUser = async (id) => {
    try {
        if (!isObjectId(id)) return { success: false, message: "User not found" };
        const result = await User.findByIdAndDelete(id);
        if (!result) return { success: false, message: "User not found" };

        return { success: true, message: "User deleted successfully" };
    } catch (err) {
        console.log(err.message);
        return { success: false, message: "Error while deleting user" };
    }
}

exports.updateUserStatus = async (_id, status) => {
    try {
        if (!isObjectId(_id) || typeof status !== "boolean") return { success: false, message: "Invalid request" };
        const result = await User.updateOne(
            { _id },
            { $set: { isActive: status } }
        );

        if (result.modifiedCount === 1) {
            return { success: true, message: "User status updated" }
        } else {
            return { success: false, message: "User status not updated" }
        }
    } catch (err) {
        console.log(err.message);
        return { success: false, message: "Error while updating user status" };
    }
};
