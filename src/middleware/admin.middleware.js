export default function adminAuth(req, res, next) {
    // Simple header-based admin check. Set header 'x-admin: true' for admin requests.
    const isAdmin = (req.headers['x-admin'] === 'true');
    if (!isAdmin) return res.status(403).json({ message: 'Admin only' });
    return next();
}
