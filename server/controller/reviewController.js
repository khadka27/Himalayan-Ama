const reviewServices = require("../service/reviewServices")
const { str, isEmail, isObjectId } = require("../util/security")

exports.getAllReviews = async (req, res) => {
    try {
        const reviews = await reviewServices.getAllReviews();
        return res.status(200).json({ success: true, reviews: reviews || [] })
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.getPublishedReviews = async (req, res) => {
    try {
        const reviews = await reviewServices.getPublishedReviews();
        return res.status(200).json({ success: true, reviews: reviews || [] })
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.addReview = async (req, res) => {
    try {
        const b = req.body || {};
        const data = {
            userName: str(b.userName, 100),
            userEmail: str(b.userEmail, 254).toLowerCase(),
            flat: b.flat,
            rating: Number.parseInt(b.rating, 10),
            review: str(b.review, 3000),
            isPublished: false, // always moderated by staff first
        };
        if (!data.userName || !data.review) return res.status(400).json({ success: false, message: "Please add your name and a review." });
        if (!isEmail(data.userEmail)) return res.status(400).json({ success: false, message: "Please enter a valid email address." });
        if (!isObjectId(data.flat)) return res.status(400).json({ success: false, message: "Please choose where you stayed." });
        if (!(data.rating >= 1 && data.rating <= 5)) return res.status(400).json({ success: false, message: "Rating must be between 1 and 5." });
        const result = await reviewServices.addReview(data);
        if (result.success) {
            return res.status(201).json(result)
        }
        return res.status(400).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.updateReviewStatus = async (req, res) => {
    try {
        const { id, status } = req.body;
        if (!isObjectId(id) || typeof status !== "boolean") return res.status(400).json({ success: false, message: "Invalid request" });

        const result = await reviewServices.updateReviewStatus(id, status);
        if (result.success) return res.status(200).json(result)
        return res.status(404).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}

exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await reviewServices.deleteReview(id);
        if (result.success) return res.status(200).json(result)
        return res.status(404).json(result)
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: "Something went wrong. Please try again." })
    }
}