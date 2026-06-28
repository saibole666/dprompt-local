import React, { useState } from 'react'
import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Home from './routes/Home.jsx'
import DaoShengYi from './routes/DaoShengYi.jsx'
import HuaShanLunJian from './routes/HuaShanLunJian.jsx'
import WuZheDianFeng from './routes/WuZheDianFeng.jsx'
import NovelToScript from './routes/NovelToScript.jsx'
import Gallery from './routes/Gallery.jsx'
import Settings from './routes/Settings.jsx'
import Admin from './routes/Admin.jsx'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [role, setRole] = useState('user') // 'user' | 'admin'
  const [showRoleMenu, setShowRoleMenu] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: '分镜生成', icon: '🎬' },
    { path: '/dao-sheng-yi', label: '道生一', icon: '☯️' },
    { path: '/hua-shan-lun-jian', label: '华山论剑', icon: '⚔️' },
    { path: '/wu-zhe-dian-feng', label: '无辙巅峰', icon: '🏔️' },
    { path: '/novel-to-script', label: '小说转剧本', icon: '📖' },
    { path: '/gallery', label: '画廊', icon: '🖼️' },
    { path: '/settings', label: '设置', icon: '⚙️' },
    ...(role === 'admin' ? [{ path: '/admin', label: '管理', icon: '🔧' }] : []),
  ]

  const userProfile = role === 'admin'
    ? { avatar: 'A', name: '管理员', badge: '🛡️ 管理员' }
    : { avatar: 'D', name: '演示用户', badge: '👤 普通用户' }

  return (
    <div className="app-container">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">🎬</span>
            {sidebarOpen && <span className="logo-text">分镜台2.0</span>}
          </div>
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="nav-list">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="sidebar-footer">
            <div className="user-info" onClick={() => setShowRoleMenu(!showRoleMenu)} style={{ cursor: 'pointer', position: 'relative' }}>
              <div className="avatar" style={{ background: role === 'admin' ? 'linear-gradient(135deg, #f59e0b, #ef4444)' : undefined }}>
                {userProfile.avatar}
              </div>
              <div>
                <div className="username">{userProfile.name}</div>
                <div className="user-role">{userProfile.badge}</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-muted)' }}>▾</span>
            </div>
            {showRoleMenu && (
              <div className="role-menu">
                <div
                  className={`role-menu-item ${role === 'user' ? 'active' : ''}`}
                  onClick={() => { setRole('user'); setShowRoleMenu(false) }}
                >
                  👤 普通用户
                </div>
                <div
                  className={`role-menu-item ${role === 'admin' ? 'active' : ''}`}
                  onClick={() => { setRole('admin'); setShowRoleMenu(false) }}
                >
                  🛡️ 管理员
                </div>
              </div>
            )}
          </div>
        )}
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h1 className="page-title">
            {navItems.find(n => 
              n.path === location.pathname || 
              (n.path !== '/' && location.pathname.startsWith(n.path))
            )?.label || '分镜台2.0'}
          </h1>
          <div className="top-bar-actions">
            <span className="local-badge">🏠 本地运行</span>
          </div>
        </header>
        <div className="content-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dao-sheng-yi" element={<DaoShengYi />} />
            <Route path="/hua-shan-lun-jian" element={<HuaShanLunJian />} />
            <Route path="/wu-zhe-dian-feng" element={<WuZheDianFeng />} />
            <Route path="/novel-to-script" element={<NovelToScript />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
