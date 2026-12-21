const bookingServices = require("../service/bookingServices")
const { isObjectId, isEmail, str } = require("../util/security")

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await bookingServices.getAllBookings();
        return res.status(200).json({ success: true, bookings: bookings || [] })
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.getBookingsByFlat = async (req, res) => {
    try {
        const { flatId } = req.params;
        if (!isObjectId(flatId)) return res.status(400).json({ success: false, message: "Invalid apartment" });
        const bookings = await bookingServices.getBookingsByFlat(flatId);
        if (req.user) return res.status(200).json({ success: true, bookings: bookings || [] });
        // Public callers (the booking calendar) only need confirmed date ranges. No guest details.
        const blocked = (bookings || [])
            .filter((b) => b.isVerified)
            .map((b) => ({ startDate: b.startDate, endDate: b.endDate, isVerified: true }));
        return res.status(200).json({ success: true, bookings: blocked })
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

const MAX_NIGHTS = 90;

/** Whitelists and validates a public booking request. Returns [data, error]. */
function parseBookingRequest(body = {}) {
    const userName = str(body.userName, 100);
    const email = str(body.email, 254).toLowerCase();
    const phone = str(body.phone, 30);
    const message = str(body.message, 2000);
    const flat = body.flat;
    const start = new Date(body.startDate);
    const end = new Date(body.endDate);
    const participants = Number.parseInt(body.participants, 10) || 1;

    if (!userName) return [null, "Please enter your name."];
    if (!isEmail(email)) return [null, "Please enter a valid email address."];
    if (phone && !/^[+\d\s()-]{6,30}$/.test(phone)) return [null, "Please enter a valid phone number."];
    if (!isObjectId(flat)) return [null, "Please choose an apartment."];
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return [null, "Please choose your dates."];
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (start < today) return [null, "Check-in can't be in the past."];
    const nights = Math.round((end - start) / 86400000);
    if (nights < 1) return [null, "Check-out must be after check-in."];
    if (nights > MAX_NIGHTS) return [null, `For stays longer than ${MAX_NIGHTS} nights, please contact us directly.`];
    if (participants < 1 || participants > 10) return [null, "Guests must be between 1 and 10."];

    // isVerified / status are never taken from the request.
    return [{ userName, email, phone, message, flat, startDate: start, endDate: end, participants }, null];
}

exports.addBooking = async (req, res) => {
    try {
        const [data, error] = parseBookingRequest(req.body);
        if (error) return res.status(400).json({ success: false, message: error });
        const result = await bookingServices.addBooking(data);
        if (result.success) {
            return res.status(201).json(result)
        }
        return res.status(400).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.updateBookingStatus = async (req, res) => {
    try {
        const { id, isVerified } = req.body;
        if (!isObjectId(id) || typeof isVerified !== "boolean") return res.status(400).json({ success: false, message: "Invalid request" });

        const result = await bookingServices.updateBookingStatus(id, isVerified);
        if (result.success) return res.status(200).json(result)
        return res.status(404).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isObjectId(id)) return res.status(400).json({ success: false, message: "Invalid request" });
        const result = await bookingServices.rejectBooking(id);
        if (result.success) return res.status(200).json(result)
        return res.status(404).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}
