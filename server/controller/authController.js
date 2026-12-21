const userService = require("../service/userService.js");
const { serverError } = require("../util/security");

exports.login = async (req, res) => {
    try {
        const result = await userService.login(req.body);
        if (result.success) return res.status(200).json(result);
        return res.status(401).json(result);
    } catch (err) {
        return serverError(res, err, "login");
    }
};
