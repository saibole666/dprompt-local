import express from 'express';
const router = express.Router();

// ============================================================
// Mock 数据：分镜生成结果模板
// ============================================================

const mockStoryboard = {
  title: '晨曦之约',
  scenes: [
    {
      id: 1,
      visual: '清晨，金色的阳光穿过薄雾洒在古老的石桥上。桥下溪水潺潺，水面泛起粼粼波光。远处山峦叠嶂，若隐若现。',
      action: '一位年轻旅人缓步走上石桥，微风吹动他的衣袂。他停下脚步，凝视着远方的山峦，深吸一口气。',
      dialogue: '（轻声自语）终于到了...这片传说中的土地。',
      camera: '全景 → 缓慢推进至中景',
      visual_cue: '慢镜头推近，使用柔光滤镜，突出晨光的温暖感',
      duration: 8,
      style: '写实唯美风格'
    },
    {
      id: 2,
      visual: '石桥另一端，一位白发老者坐在青石上抚琴。古琴声悠扬，与溪水声交织。几片落叶随风飘落在琴弦上。',
      action: '老者手指在琴弦上灵活拨动，眼神深邃。他注意到旅人的到来，指尖微微一顿，随即继续弹奏。',
      dialogue: '',
      camera: '中景 → 特写琴弦',
      visual_cue: '特写琴弦震颤的细节，搭配落叶飘落的慢动作',
      duration: 6,
      style: '写实唯美风格'
    },
    {
      id: 3,
      visual: '旅人走到老者面前，两人目光交汇。阳光在两人之间形成一道光柱，尘埃在光中飞舞。古琴声渐弱。',
      action: '旅人深深鞠躬。老者微微点头，将琴轻轻推向一旁，示意旅人在对面石凳坐下。',
      dialogue: '旅人：晚辈冒昧，打扰前辈雅兴。\n老者：无妨，有缘人自会相逢。坐吧。',
      camera: '过肩镜头 → 双人近景',
      visual_cue: '利用自然光柱构图，双人近景时使用浅景深',
      duration: 10,
      style: '写实唯美风格'
    }
  ]
};

const mockMVStoryboard = {
  title: '星辰之歌',
  duration: 180,
  scenes: [
    {
      id: 1,
      visual: '深邃的星空背景下，一颗流星划过天际。镜头跟随流星穿越云层，俯瞰城市灯火。',
      action: '流星化作光点，缓缓降落在城市最高建筑的尖顶上。',
      camera: '俯冲航拍视角',
      visual_cue: '粒子特效营造流星轨迹，城市灯光虚化为光斑',
      duration: 15,
      style: '梦幻科技感'
    },
    {
      id: 2,
      visual: '高楼天台上，一位歌手站在边缘，身后是万家灯火。风吹动他的头发和衣角。',
      action: '歌手仰望星空，缓缓闭上眼睛，开始歌唱。',
      dialogue: '（歌声起）在无尽的黑夜中寻找你的光芒...',
      camera: '低角度仰拍 → 缓慢环绕',
      visual_cue: '逆光拍摄，勾勒人物剪影，城市灯光作为背景光斑',
      duration: 20,
      style: '梦幻科技感'
    },
    {
      id: 3,
      visual: '随着音乐高潮，城市中的灯光开始有节奏地闪烁，形成光的波浪。',
      action: '歌手张开双臂，城市灯光随着他的手势变换颜色和节奏。',
      camera: '无人机俯瞰 → 快速拉升',
      visual_cue: '灯光与音乐节拍同步的CGI特效，色彩从冷色渐变到暖色',
      duration: 25,
      style: '梦幻科技感'
    }
  ]
};

// ============================================================
// POST /api/generate/storyboard - 生成分镜
// ============================================================
router.post('/generate/storyboard', (req, res) => {
  const { prompt, mode } = req.body;
  
  if (!prompt || prompt.trim() === '') {
    return res.status(400).json({ error: '请输入场景描述' });
  }

  // 模拟处理延迟
  setTimeout(() => {
    res.json({
      success: true,
      mode: mode || 'standard',
      data: {
        ...mockStoryboard,
        title: `「${prompt.slice(0, 20)}」分镜脚本`,
        generatedAt: new Date().toISOString()
      }
    });
  }, 1500);
});

// ============================================================
// POST /api/generate/mv - 生成 MV 分镜
// ============================================================
router.post('/generate/mv', (req, res) => {
  const { theme, region, musicType } = req.body;
  
  if (!theme || theme.trim() === '') {
    return res.status(400).json({ error: '请输入视频主题' });
  }

  setTimeout(() => {
    res.json({
      success: true,
      data: {
        ...mockMVStoryboard,
        title: `「${theme}」MV 分镜脚本`,
        theme,
        region: region || '通用',
        musicType: musicType || '流行',
        generatedAt: new Date().toISOString()
      }
    });
  }, 1500);
});

// ============================================================
// POST /api/generate/novel-to-script - 小说转剧本
// ============================================================
router.post('/generate/novel-to-script', (req, res) => {
  const { content } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: '请上传或输入小说内容' });
  }

  setTimeout(() => {
    res.json({
      success: true,
      data: {
        title: '转剧本结果',
        scenes: [
          {
            sceneNumber: 1,
            location: '城外古道',
            time: '日',
            characters: ['林风', '老者'],
            action: '林风策马奔驰在古道上，尘土飞扬。前方出现一位老者拦路。',
            dialogue: '老者：来者可是林家后人？\n林风：正是在下，前辈有何指教？',
            notes: '古装武侠风格，色调偏暖'
          },
          {
            sceneNumber: 2,
            location: '竹林深处',
            time: '日',
            characters: ['林风', '老者'],
            action: '老者带林风进入竹林，竹叶随风飘落。老者停下脚步，背对林风。',
            dialogue: '老者：你林家世代守护的秘密，今日该交到你手上了。',
            notes: '光影斑驳，营造神秘氛围'
          }
        ],
        originalTitle: '未命名作品',
        generatedAt: new Date().toISOString()
      }
    });
  }, 2000);
});

// ============================================================
// POST /api/generate/enhance - AI 润色描述
// ============================================================
router.post('/generate/enhance', (req, res) => {
  const { text } = req.body;
  
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: '请输入需要润色的文本' });
  }

  setTimeout(() => {
    res.json({
      success: true,
      data: {
        original: text,
        enhanced: `晨曦微露，金色的光芒如轻纱般穿透薄雾，温柔地洒落在古老的青石桥上。桥下，清澈的溪水在晨光中泛着细碎的波光，仿佛撒满了碎金。远处的山峦层叠起伏，在薄雾中若隐若现，宛如一幅水墨画卷。\n\n一位年轻的旅人缓步走上石桥，晨风轻柔地拂过他的衣袂，衣角在微风中轻轻摆动。他在桥中央停下脚步，深深地吸了一口清新的空气，目光投向远方若隐若现的山峦，眼中闪烁着期待与感慨。`,
        generatedAt: new Date().toISOString()
      }
    });
  }, 1000);
});

// ============================================================
// GET /api/gallery - 获取画廊列表
// ============================================================
router.get('/gallery', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, title: '晨曦之约', type: 'storyboard', createdAt: '2026-06-28T10:00:00Z', thumbnail: null },
      { id: 2, title: '星辰之歌', type: 'mv', createdAt: '2026-06-27T15:30:00Z', thumbnail: null },
      { id: 3, title: '竹海听风', type: 'storyboard', createdAt: '2026-06-26T09:15:00Z', thumbnail: null },
      { id: 4, title: '都市夜曲', type: 'mv', createdAt: '2026-06-25T20:00:00Z', thumbnail: null },
    ]
  });
});

// ============================================================
// GET /api/gallery/:id - 获取单个作品详情
// ============================================================
router.get('/gallery/:id', (req, res) => {
  res.json({
    success: true,
    data: {
      id: parseInt(req.params.id),
      ...mockStoryboard,
      createdAt: '2026-06-28T10:00:00Z'
    }
  });
});

export default router;
