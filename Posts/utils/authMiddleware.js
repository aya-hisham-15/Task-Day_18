const { fetchREQUEST } = require('../../gateway/utils/fetchREQUEST');

exports.authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });

    const data = await fetchREQUEST('http://localhost:3000/auth/verify-token', { token });
    if (!data.valid) return res.status(401).json({ message: 'Invalid token' });

    req.user = { id: data.userId, username: data.username };
    next();
  } catch (err) {
    res.status(500).json({ message: 'Auth Service error', error: err.message });
  }
};
