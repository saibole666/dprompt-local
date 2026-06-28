import React, { useState } from 'react'

function HuaShanLunJian() {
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
        body: JSON.stringify({ prompt, mode: 'hua-shan-lun-jian' })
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
      <div className="card" style={{ borderColor: 'rgba(251,191,36,0.2)', background: 'linear-gradient(135deg, rgba(251,191,36,0.05), transparent)' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>⚔️ 华山论剑</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
          高手过招，招招见血。此模式专注于高冲突、强张力的对决场景，适合打斗、辩论、竞技等对抗性情节。
          每一个分镜都充满火药味。
        </p>
      </div>

      <div className="card">
        <div className="input-group">
          <label className="input-label">描述对决场景</label>
          <textarea
            className="textarea"
            placeholder="例如：月光下，两位剑客对峙于华山之巅。东瀛剑客率先拔刀，刀光如月华般倾泻。中原剑客身形不动，只待对方近身三尺才出剑..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={5}
          />
        </div>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
          {loading ? '⏳ 生成中...' : '⚔️ 华山论剑 · 生成对决分镜'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <div>高手过招，招招致命...</div>
        </div>
      )}

      {result && !loading && (
        <div className="storyboard-result">
          <h2 className="storyboard-title">⚔️ {result.title}</h2>
          {result.scenes.map((scene, i) => (
            <div className="scene-card" key={i}>
              <div className="scene-header">
                <span className="scene-number">{i + 1}</span>
                <span style={{ fontWeight: 600 }}>第 {i + 1} 回合</span>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">📹 镜头</div>
                <div className="scene-field-value">{scene.camera}</div>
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

export default HuaShanLunJian
