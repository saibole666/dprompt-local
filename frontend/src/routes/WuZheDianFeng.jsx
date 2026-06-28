import React, { useState } from 'react'

function WuZheDianFeng() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  // MV mode - also supports theme/region/musicType
  const [mvMode, setMvMode] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setResult(null)
    try {
      if (mvMode) {
        const res = await fetch('/api/generate/mv', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ theme: prompt, region: '通用', musicType: '流行' })
        })
        const data = await res.json()
        if (data.success) setResult(data.data)
      } else {
        const res = await fetch('/api/generate/storyboard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, mode: 'wu-zhe-dian-feng' })
        })
        const data = await res.json()
        if (data.success) setResult(data.data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home-page">
      <div className="card" style={{ borderColor: 'rgba(74,222,128,0.2)', background: 'linear-gradient(135deg, rgba(74,222,128,0.05), transparent)' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>🏔️ 无辙巅峰</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
          「行至无辙处，方知巅峰路。」—— 无辙巅峰模式是 MV 视觉设计师模式，擅长根据音乐特质创作富有艺术感的视频提示词。
          突破常规，创造前所未有的视觉体验。
        </p>
        <div className="mode-selector">
          <button className={`mode-btn ${!mvMode ? 'active' : ''}`} onClick={() => setMvMode(false)}>🎬 故事分镜</button>
          <button className={`mode-btn ${mvMode ? 'active' : ''}`} onClick={() => setMvMode(true)}>🎵 MV 视觉设计</button>
        </div>
      </div>

      <div className="card">
        <div className="input-group">
          <label className="input-label">{mvMode ? '输入视频主题 / 歌词 / 音乐感受' : '输入场景描述'}</label>
          <textarea
            className="textarea"
            placeholder={mvMode 
              ? '例如：一首关于星辰与大海的电子音乐，节奏从舒缓到激昂，画面从深海逐渐升向星空...'
              : '例如：在无尽的花海中，一位舞者随风起舞，花瓣围绕她旋转，天空中的云彩也在跟着律动...'}
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={5}
          />
        </div>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
          {loading ? '⏳ 生成中...' : mvMode ? '🎵 生成 MV 分镜' : '🏔️ 无辙巅峰 · 生成分镜'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <div>{mvMode ? '创造前所未有的视觉体验...' : '行至无辙处...'}</div>
        </div>
      )}

      {result && !loading && (
        <div className="storyboard-result">
          <h2 className="storyboard-title">{mvMode ? '🎵' : '🏔️'} {result.title}</h2>
          {result.scenes?.map((scene, i) => (
            <div className="scene-card" key={i}>
              <div className="scene-header">
                <span className="scene-number">{i + 1}</span>
                <span style={{ fontWeight: 600 }}>片段 {i + 1}</span>
                {scene.duration && <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>⏱ {scene.duration}秒</span>}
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
                  <div className="scene-field-label">🎵 歌词/对白</div>
                  <div className="scene-field-value" style={{ color: 'var(--warning)' }}>{scene.dialogue}</div>
                </div>
              )}
              <div className="scene-field">
                <div className="scene-field-label">🎯 视觉建议</div>
                <div className="scene-field-value" style={{ color: 'var(--text-muted)' }}>{scene.visual_cue}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WuZheDianFeng
