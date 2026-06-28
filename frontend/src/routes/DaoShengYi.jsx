import React, { useState } from 'react'

function DaoShengYi() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/generate/storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode: 'dao-sheng-yi' })
      })
      const data = await res.json()
      if (data.success) setResult(data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home-page">
      <div className="card" style={{ borderColor: 'rgba(124,92,255,0.2)', background: 'linear-gradient(135deg, rgba(124,92,255,0.05), transparent)' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>☯️ 道生一</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
          「道生一，一生二，二生三，三生万物」—— 从最核心的意念出发，让故事自然生长。
          此模式适合从零开始构建完整的故事框架。
        </p>
      </div>

      <div className="card">
        <div className="input-group">
          <label className="input-label">输入核心概念 / 主题</label>
          <textarea
            className="textarea"
            placeholder="例如：一个关于救赎的故事，主角是一个失去记忆的剑客，他必须找到四件上古神器才能恢复记忆..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={5}
          />
        </div>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
          {loading ? '⏳ 生成中...' : '☯️ 道生一 · 生成故事分镜'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <div>从「道」出发，演化故事...</div>
        </div>
      )}

      {result && !loading && (
        <div className="storyboard-result">
          <h2 className="storyboard-title">☯️ {result.title}</h2>
          {result.scenes.map((scene, i) => (
            <div className="scene-card" key={i}>
              <div className="scene-header">
                <span className="scene-number">{i + 1}</span>
                <span style={{ fontWeight: 600 }}>第 {i + 1} 幕</span>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">🎨 画面</div>
                <div className="scene-field-value">{scene.visual}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">🏃 动作</div>
                <div className="scene-field-value">{scene.action}</div>
              </div>
              {scene.dialogue && (
                <div className="scene-field">
                  <div className="scene-field-label">💬 对白</div>
                  <div className="scene-field-value" style={{ color: 'var(--warning)' }}>{scene.dialogue}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DaoShengYi
