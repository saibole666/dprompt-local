import React, { useState, useEffect } from 'react'

function Gallery() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    fetch('/api/gallery')
      .then(r => r.json())
      .then(data => {
        if (data.success) setItems(data.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>🖼️ 我的作品画廊</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 6 }}>
          浏览已生成的所有分镜和 MV 脚本
        </p>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <div>加载作品中...</div>
        </div>
      ) : (
        <div className="gallery-grid">
          {items.map(item => (
            <div className="gallery-item" key={item.id} onClick={() => setSelectedItem(item)}>
              <div className="gallery-item-icon">
                {item.type === 'mv' ? '🎵' : '🎬'}
              </div>
              <div className="gallery-item-title">{item.title}</div>
              <div className="gallery-item-meta">
                {new Date(item.createdAt).toLocaleDateString()}
              </div>
              <span className={`gallery-item-type type-${item.type}`}>
                {item.type === 'mv' ? 'MV 分镜' : '故事分镜'}
              </span>
            </div>
          ))}
        </div>
      )}

      {selectedItem && (
        <div className="card" style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontWeight: 600, fontSize: 18 }}>{selectedItem.title}</span>
            <button className="btn btn-secondary btn-sm" onClick={() => setSelectedItem(null)}>
              关闭
            </button>
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            类型：{selectedItem.type === 'mv' ? '🎵 MV 分镜' : '🎬 故事分镜'} · 
            创建时间：{new Date(selectedItem.createdAt).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
