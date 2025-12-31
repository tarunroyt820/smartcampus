// backend/auth.js
module.exports = {
    validateUser: function (regno) {
        const allowedRegNo = "21BCS005";
        return regno === allowedRegNo;
    }
};
