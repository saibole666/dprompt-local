import React, { useState, useEffect } from 'react'

function Admin() {
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('/api/admin/users')
      .then(r => r.json())
      .then(data => { if (data.success) setUsers(data.data) })
      .catch(() => {})
    fetch('/api/admin/stats')
      .then(r => r.json())
      .then(data => { if (data.success) setStats(data.data) })
      .catch(() => {})
  }, [])

  const handleSearch = (e) => {
    setSearch(e.target.value)
    fetch(`/api/admin/users/search?q=${e.target.value}`)
      .then(r => r.json())
      .then(data => { if (data.success) setUsers(data.data) })
      .catch(() => {})
  }

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title">🔧 管理面板</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          系统管理和用户管理（本地模式）
        </p>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">总用户数</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.totalStoryboards}</div>
            <div className="stat-label">分镜总数</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.totalGenerations}</div>
            <div className="stat-label">生成次数</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.activeToday}</div>
            <div className="stat-label">今日活跃</div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-title">👥 用户管理</div>
        <div className="input-group">
          <input
            className="input"
            placeholder="🔍 搜索用户..."
            value={search}
            onChange={handleSearch}
          />
        </div>
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>用户名</th>
              <th>邮箱</th>
              <th>角色</th>
              <th>创建时间</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td style={{ fontWeight: 600 }}>{user.username}</td>
                <td style={{ color: 'var(--text-muted)' }}>{user.email}</td>
                <td>
                  <span className={`gallery-item-type type-${user.role === 'admin' ? 'storyboard' : 'mv'}`}>
                    {user.role === 'admin' ? '管理员' : '用户'}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin
