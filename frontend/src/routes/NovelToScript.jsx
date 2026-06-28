import React, { useState } from 'react'

function NovelToScript() {
  const [content, setContent] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState('')

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (ev) => setContent(ev.target.result)
    reader.readAsText(file)
  }

  const handleGenerate = async () => {
    if (!content.trim()) return
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/generate/novel-to-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: content.slice(0, 5000) })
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
    <div className="novel-page">
      <div className="card" style={{ borderColor: 'rgba(251,191,36,0.2)', background: 'linear-gradient(135deg, rgba(251,191,36,0.05), transparent)' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>📖 小说转剧本</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
          将小说章节自动转换为专业剧本格式，包含场景划分、对白提取、镜头建议。
          支持 PDF、Word、TXT、JSON 格式文件。
        </p>
      </div>

      <div className="card">
        <div className="upload-area" onClick={() => document.getElementById('fileInput').click()}>
          <div className="upload-icon">📂</div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>点击上传文件</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>支持 PDF, Word, TXT, JSON ...</div>
          <input
            id="fileInput"
            type="file"
            accept=".txt,.json,.md"
            style={{ display: 'none' }}
            onChange={handleFileUpload}
          />
        </div>
        {fileName && (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
            已选择: {fileName}
          </div>
        )}

        <div className="input-group">
          <label className="input-label">或直接粘贴小说内容</label>
          <textarea
            className="textarea"
            placeholder="将小说章节内容粘贴在这里..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={8}
          />
          <div className="input-hint">建议输入 500-5000 字以获得最佳效果</div>
        </div>

        <button className="btn btn-primary" onClick={handleGenerate} disabled={loading || !content.trim()}>
          {loading ? '⏳ 转换中...' : '📖 转换为剧本'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <div>正在分析小说结构，提取场景和对白...</div>
        </div>
      )}

      {result && !loading && (
        <div className="storyboard-result">
          <h2 className="storyboard-title">📋 剧本：{result.title}</h2>
          {result.scenes.map((scene, i) => (
            <div className="scene-card" key={i}>
              <div className="scene-header">
                <span className="scene-number">{scene.sceneNumber || i + 1}</span>
                <span style={{ fontWeight: 600 }}>场景 {scene.sceneNumber || i + 1}</span>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">📍 地点</div>
                <div className="scene-field-value">{scene.location}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">⏰ 时间</div>
                <div className="scene-field-value">{scene.time}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">👥 角色</div>
                <div className="scene-field-value">{scene.characters?.join('、') || '无'}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">🏃 动作说明</div>
                <div className="scene-field-value">{scene.action}</div>
              </div>
              <div className="scene-field">
                <div className="scene-field-label">💬 对白</div>
                <div className="scene-field-value" style={{ color: 'var(--warning)' }}>{scene.dialogue}</div>
              </div>
              {scene.notes && (
                <div className="scene-field">
                  <div className="scene-field-label">📝 备注</div>
                  <div className="scene-field-value" style={{ color: 'var(--text-muted)' }}>{scene.notes}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NovelToScript
