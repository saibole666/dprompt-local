import React, { useState } from 'react'

function Settings() {
  const [language, setLanguage] = useState('zh-CN')
  const [autoSave, setAutoSave] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [tokenCount, setTokenCount] = useState('2048')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-page">
      <div className="card">
        <div className="card-title">⚙️ 设置</div>

        <div className="setting-item">
          <div>
            <div style={{ fontWeight: 500 }}>🌐 界面语言</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>选择显示语言</div>
          </div>
          <select className="select" style={{ width: 160 }} value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="zh-CN">简体中文</option>
            <option value="zh-TW">繁體中文</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="setting-item">
          <div>
            <div style={{ fontWeight: 500 }}>💾 自动保存</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>自动保存生成结果到画廊</div>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={autoSave} onChange={e => setAutoSave(e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div>
            <div style={{ fontWeight: 500 }}>🔔 系统通知</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>接收产品更新和系统消息通知</div>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div>
            <div style={{ fontWeight: 500 }}>🔢 默认 Token 数量</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>每次生成使用的最大 Token 数</div>
          </div>
          <select className="select" style={{ width: 160 }} value={tokenCount} onChange={e => setTokenCount(e.target.value)}>
            <option value="1024">1024</option>
            <option value="2048">2048</option>
            <option value="4096">4096</option>
            <option value="8192">8192</option>
          </select>
        </div>

        <div className="setting-item">
          <div>
            <div style={{ fontWeight: 500 }}>📤 默认导出格式</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>选择默认的导出文件格式</div>
          </div>
          <select className="select" style={{ width: 160 }}>
            <option value="txt">TXT</option>
            <option value="doc">Word (DOC)</option>
            <option value="pdf">PDF</option>
          </select>
        </div>

        <div style={{ marginTop: 20 }}>
          <button className="btn btn-primary" onClick={handleSave}>
            {saved ? '✅ 已保存' : '💾 保存设置'}
          </button>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-title">👤 个人资料</div>
        <div className="input-group">
          <label className="input-label">用户名</label>
          <input className="input" defaultValue="演示用户" />
        </div>
        <div className="input-group">
          <label className="input-label">邮箱</label>
          <input className="input" type="email" defaultValue="demo@dprompt.local" />
        </div>
        <button className="btn btn-secondary">📝 更新个人资料</button>
      </div>
    </div>
  )
}

export default Settings
