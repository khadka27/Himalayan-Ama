// Any active staff account (role "admin" or "super").
module.exports = require("./auth").requireRole("admin");
