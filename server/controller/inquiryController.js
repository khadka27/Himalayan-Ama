const inquiryService = require("../service/inquiryService");
const { str, isEmail } = require("../util/security");

const createInquiry = async (req, res) => {
    try {
        const b = req.body || {};
        const inquiryData = {
            name: str(b.name, 100),
            email: str(b.email, 254).toLowerCase(),
            phone: str(b.phone, 30) || undefined,
            message: str(b.message, 3000),
            flat: str(b.flat, 150) || "General Inquiry",
        };
        if (!inquiryData.name || !inquiryData.message) return res.status(400).json({ success: false, message: "Please add your name and a message." });
        if (!isEmail(inquiryData.email)) return res.status(400).json({ success: false, message: "Please enter a valid email address." });
        await inquiryService.createInquiry(inquiryData);
        // Don't echo the stored document back to an anonymous caller.
        res.status(201).json({ success: true, message: "Thanks. We'll reply within a day." });
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
    }
};

const getAllInquiries = async (req, res) => {
    try {
        const inquiries = await inquiryService.getAllInquiries();
        res.status(200).json({ success: true, data: inquiries });
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
    }
};

module.exports = {
    createInquiry,
    getAllInquiries
};
