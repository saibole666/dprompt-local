import express from 'express';
const router = express.Router();

// Mock user data
const users = [
  { id: 1, username: 'admin', email: 'admin@dprompt.local', role: 'admin', createdAt: '2026-01-01T00:00:00Z' },
  { id: 2, username: 'demo', email: 'demo@dprompt.local', role: 'user', createdAt: '2026-06-01T00:00:00Z' },
];

// GET /api/admin/users
router.get('/users', (req, res) => {
  res.json({ success: true, data: users });
});

// GET /api/admin/users/search
router.get('/users/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json({ success: true, data: users });
  const filtered = users.filter(u => 
    u.username.includes(q) || u.email.includes(q)
  );
  res.json({ success: true, data: filtered });
});

// GET /api/admin/stats
router.get('/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalUsers: 2,
      totalStoryboards: 47,
      totalGenerations: 128,
      storageUsed: '256 MB',
      activeToday: 3
    }
  });
});

// PUT /api/admin/settings
router.put('/settings', (req, res) => {
  res.json({ success: true, message: '设置已更新' });
});

export default router;
