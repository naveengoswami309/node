
function authMiddleware(req, res, next) {
    // Example authentication check
    const authorized = req.headers['authorization'];
    const token = authorized.split(' ')[1]; // Assuming Bearer token
    if (token === "naveen") {
        next(); // User is authenticated, proceed to the next middleware/route handler
    } else {
        res.status(200).json({ message: "unauthorized user" });
    }
}
module.exports = authMiddleware;