import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('standard')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const modes = [
    { id: 'standard', label: '标准分镜' },
    { id: 'cinematic', label: '电影级' },
    { id: 'animation', label: '动画风格' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch('/api/generate/storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode })
      })
      const data = await res.json()
      if (data.success) {
        setResult(data.data)
      } else {
        setError(data.error || '生成失败')
      }
    } catch (err) {
      setError('请求失败，请确保后端服务已启动 (http://localhost:3001)')
    } finally {
      setLoading(false)
    }
  }

  const handleEnhance = async () => {
    if (!prompt.trim()) return
    try {
      const res = await fetch('/api/generate/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: prompt })
      })
      const data = await res.json()
      if (data.success) {
        setPrompt(data.data.enhanced)
      }
    } catch (err) {
      console.error('Enhance failed:', err)
    }
  }

  const handleExport = (format) => {
    if (!result) return
    const text = result.scenes.map((s, i) => 
      `【场景 ${i + 1}】\n📹 镜头：${s.camera}\n🎨 画面：${s.visual}\n🏃 动作：${s.action}\n💬 对白：${s.dialogue || '无'}\n🎯 镜头建议：${s.visual_cue}\n`
    ).join('\n---\n\n')
    
    const blob = new Blob([`# ${result.title}\n\n${text}`], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${result.title}.${format === 'word' ? 'doc' : 'txt'}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="home-page">
      <div className="card prompt-section">
        <div className="card-title">🎬 场景描述</div>
        <div className="input-group">
          <label className="input-label">描述你想生成的场景或故事</label>
          <textarea
            className="textarea"
            placeholder="例如：清晨，一位年轻的旅人走在古老的石桥上，阳光穿过薄雾洒在他身上。桥的另一端，一位白发老者在抚琴..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={5}
          />
          <div className="input-hint">描述越详细，生成的分镜越精准</div>
        </div>

        <div className="input-group">
          <label className="input-label">生成模式</label>
          <div className="mode-selector">
            {modes.map(m => (
              <button
                key={m.id}
                className={`mode-btn ${mode === m.id ? 'active' : ''}`}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="actions-row">
          <button className="btn btn-primary" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
            {loading ? '⏳ 生成中...' : '✨ 生成分镜'}
          </button>
          <button className="btn btn-secondary" onClick={handleEnhance} disabled={!prompt.trim()}>
            ✨ AI 润色描述
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/dao-sheng-yi')}>
            ☯️ 道生一模式
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <div>AI 正在分析场景，生成分镜...</div>
        </div>
      )}

      {error && (
        <div className="card" style={{ borderColor: 'rgba(248,113,113,0.3)' }}>
          <div style={{ color: 'var(--danger)' }}>❌ {error}</div>
        </div>
      )}

      {result && !loading && (
        <div className="storyboard-result">
          <h2 className="storyboard-title">📋 {result.title}</h2>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
            生成时间：{new Date(result.generatedAt).toLocaleString()}
          </div>

          {result.scenes.map((scene, index) => (
            <div className="scene-card" key={scene.id || index}>
              <div className="scene-header">
                <span className="scene-number">{index + 1}</span>
                <span style={{ fontWeight: 600 }}>场景 {index + 1}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>⏱ {scene.duration || '--'}秒</span>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">📹 镜头</div>
                <div className="scene-field-value">{scene.camera}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">🎨 画面描述</div>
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
              <div className="scene-field">
                <div className="scene-field-label">🎯 镜头建议</div>
                <div className="scene-field-value" style={{ color: 'var(--text-muted)' }}>{scene.visual_cue}</div>
              </div>
            </div>
          ))}

          <div className="export-actions">
            <button className="btn btn-primary btn-sm" onClick={() => handleExport('txt')}>
              📄 导出 TXT
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => handleExport('word')}>
              📝 导出 Word
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => {
              const text = result.scenes.map((s, i) => 
                `【场景 ${i + 1}】\n📹 ${s.camera}\n🎨 ${s.visual}\n🏃 ${s.action}\n💬 ${s.dialogue || '无'}\n`
              ).join('\n---\n\n')
              navigator.clipboard.writeText(`# ${result.title}\n\n${text}`)
            }}>
              📋 复制全部
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
