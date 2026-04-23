// ==================== 预置场景词汇表 ====================
const SCENES = {
  '超市': {
    people: ['shōu yín yuán 收银员', 'gù kè 顾客', 'bǎo ān 保安'],
    items: ['huò jià 货架', 'tuī chē 推车', 'píng guǒ 苹果', 'niú nǎi 牛奶', 'miàn bāo 面包', 'bǐng gān 饼干', 'jī dàn 鸡蛋', 'shōu yín tái 收银台', 'guǒ zhī 果汁', 'shū cài 蔬菜'],
    environment: ['rù kǒu 入口', 'chū kǒu 出口', 'qiáng 墙', 'dì bǎn 地板', 'gòu wù chē 购物车', 'jià gé pái 价格牌']
  },
  '医院': {
    people: ['yī shēng 医生', 'hù shì 护士', 'bìng rén 病人', 'bà ba 爸爸', 'mā ma 妈妈'],
    items: ['chuáng 床', 'tīng zhěn tái 听诊台', 'yào 药', 'zhēn 针', 'bēng dài 绷带', 'wēn dù jì 温度计', 'xiě yā yí 血压仪', 'kǒu zhào 口罩'],
    environment: ['zhěn suǒ 诊所', 'guà hào chù 挂号处', 'bìng fáng 病房', 'zǒu láng 走廊', 'dēng 灯', 'qiáng 墙', 'mén 门']
  },
  '公园': {
    people: ['hái zi 孩子', 'mā ma 妈妈', 'bà ba 爸爸', 'lǎo yé ye 老爷爷', 'pó po 婆婆'],
    items: ['huá tī 滑梯', 'qiū qiān 秋千', 'cháng yǐ 长椅', 'qiú 球', 'shā kēng 沙坑', 'wán jù 玩具', 'sǎn 伞', 'shuǐ píng 水瓶'],
    environment: ['cǎo dì 草地', 'huā 花', 'shù 树', 'tiān kōng 天空', 'tài yáng 太阳', 'niǎo 小鸟', 'lā jī xiāng 垃圾桶', 'xiǎo lù 小路']
  },
  '学校': {
    people: ['lǎo shī 老师', 'tóng xué 同学', 'xiào zhǎng 校长', 'bān zhǎng 班长'],
    items: ['kè zhuō 课桌', 'yǐ zi 椅子', 'hēi bǎn 黑板', 'fěn bǐ 粉笔', 'shū bāo 书包', 'bǐ 笔', 'běn zi 本子', 'shū 书'],
    environment: ['jiào shì 教室', 'cāo chǎng 操场', 'guó qí 国旗', 'mén 门', 'chuāng 窗', 'zǒu láng 走廊', 'tú shū guǎn 图书馆']
  },
  '家庭': {
    people: ['bà ba 爸爸', 'mā ma 妈妈', 'hái zi 孩子', 'gē ge 哥哥', 'jiě jie 姐姐', 'nǎi nai 奶奶'],
    items: ['shā fā 沙发', 'diàn shì 电视', 'zhuō zi 桌子', 'yǐ zi 椅子', 'chuáng 床', 'fàn 饭', 'cài 菜', 'shuǐ 水'],
    environment: ['kè tīng 客厅', 'wò shì 卧室', 'chú fáng 厨房', 'mén 门', 'chuāng 窗', 'dēng 灯', 'dì bǎn 地板']
  },
  '动物园': {
    people: ['sī yǎng yuán 饲养员', 'yóu kè 游客', 'hái zi 孩子'],
    items: ['lǎo hǔ 老虎', 'dà xiàng 大象', 'cháng jǐng lù 长颈鹿', 'shī zi 狮子', 'hóu zi 猴子', 'tù zi 兔子', 'bào zi 豹子', 'gōng jī 公鸡'],
    environment: ['lóng zi 笼子', 'shù 树', 'cǎo dì 草地', 'hú 湖', 'xiǎo lù 小路', 'lù 鹿', 'fēng guāng dài 风光带']
  },
  '海边': {
    people: ['bà ba 爸爸', 'mā ma 妈妈', 'hái zi 孩子', 'péng yǒu 朋友'],
    items: ['shā 沙', 'shuǐ 水', 'bèi ké 贝壳', 'hǎi dài 海带', 'jī mù 积木', 'sǎn 伞', 'qiú 球', 'pái 排'],
    environment: ['hǎi 海', 'shā tān 沙滩', 'tài yáng 太阳', 'tiān kōng 天空', 'yún 云', 'chuán 船', 'hǎi làng 海浪']
  },
  '餐厅': {
    people: ['chú shī 厨师', 'fú wù yuán 服务员', 'gù kè 顾客', 'hái zi 孩子'],
    items: ['zhuō zi 桌子', 'yǐ zi 椅子', 'wǎn 碗', 'gē zi 杯子', 'kuài zi 筷子', 'sháo 勺', 'cān jīn 餐巾', 'cài 菜'],
    environment: ['mén 门', 'chuāng 窗', 'dēng 灯', 'qiáng 墙', 'fú wù tái 服务台', 'zhuō bù 桌布']
  },
  '图书馆': {
    people: ['guǎn lǐ yuán 管理员', 'dú zhě 读者', 'xué sheng 学生'],
    items: ['shū jià 书架', 'shū 书', 'zhuō zi 桌子', 'yǐ zi 椅子', 'dēng 灯', 'bǐ 笔', 'běn zi 本子'],
    environment: ['mén 门', 'chuāng 窗', 'qiáng 墙', 'dì tǎn 地毯', 'huà 画', 'zǒu láng 走廊']
  },
  '游乐场': {
    people: ['hái zi 孩子', 'mā ma 妈妈', 'bà ba 爸爸', 'péng yǒu 朋友'],
    items: ['xuán zhuǎn mù 马', 'huá tī 滑梯', 'qiū qiān 秋千', 'bèng chuáng 蹦床', 'qiú 球', 'táng 糖', 'bīng qí lín 冰淇淋'],
    environment: ['cǎo dì 草地', 'shù 树', 'mén 门', 'piào 票', 'guǎng gào 广告牌', 'guō zi 圈子']
  }
};

// API 配置
const API_BASE = 'https://api.kie.ai/api/v1';
const DEEPSEEK_API_BASE = 'https://api.deepseek.com';

// 当前状态
let currentTheme = '';
let currentVocabularies = [];

// ==================== DOM 元素 ====================
const apiKeyInput = document.getElementById('apiKeyInput');
const saveKeyBtn = document.getElementById('saveKeyBtn');
const deepseekApiKeyInput = document.getElementById('deepseekApiKeyInput');
const saveDeepseekKeyBtn = document.getElementById('saveDeepseekKeyBtn');
const themeCards = document.querySelectorAll('.theme-card');
const customThemeSection = document.getElementById('customThemeSection');
const customThemeInput = document.getElementById('customThemeInput');
const confirmCustomBtn = document.getElementById('confirmCustomBtn');
const vocabPreviewSection = document.getElementById('vocabPreviewSection');
const vocabGrid = document.getElementById('vocabGrid');
const regenerateVocabBtn = document.getElementById('regenerateVocabBtn');
const generatePosterBtn = document.getElementById('generatePosterBtn');
const statusCard = document.getElementById('statusCard');
const statusArea = document.getElementById('statusArea');
const resultCard = document.getElementById('resultCard');
const resultImage = document.getElementById('resultImage');
const downloadBtn = document.getElementById('downloadBtn');
const newPosterBtn = document.getElementById('newPosterBtn');
const toast = document.getElementById('toast');

// ==================== 工具函数 ====================

function showToast(msg, duration = 3000) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function getApiKey() {
  return localStorage.getItem('banana_api_key') || '';
}

function saveApiKey(key) {
  localStorage.setItem('banana_api_key', key);
}

function getDeepseekApiKey() {
  return localStorage.getItem('deepseek_api_key') || '';
}

function saveDeepseekApiKey(key) {
  localStorage.setItem('deepseek_api_key', key);
}

// ==================== 词汇生成 ====================

// 调用DeepSeek API生成词汇
async function generateVocabulariesByAI(theme) {
  const apiKey = getDeepseekApiKey();
  if (!apiKey) {
    throw new Error('请先设置DeepSeek API Key');
  }

  const prompt = `你是一个儿童教育专家。请为主题"${theme}"生成16个适合5-9岁儿童学习的词汇。

要求：
1. 词汇分为三类：人物(3个)、物品(8个)、环境(5个)
2. 每个词汇格式为：拼音(带声调) 汉字，例如：shōu yín yuán 收银员
3. 词汇要与主题"${theme}"高度相关
4. 词汇要简单常见，适合儿童认知

请严格按照以下JSON格式返回，不要有多余的文字：
{
  "people": ["拼音 汉字", "拼音 汉字", "拼音 汉字"],
  "items": ["拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字"],
  "environment": ["拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字", "拼音 汉字"]
}`;

  const response = await fetch(`${DEEPSEEK_API_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: '你是一个儿童教育专家，擅长为儿童设计识字词汇。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    })
  });

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message || 'DeepSeek API调用失败');
  }

  const content = data.choices[0].message.content;

  // 解析JSON
  try {
    // 提取JSON部分（去除可能的markdown代码块）
    let jsonStr = content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }
    const vocabData = JSON.parse(jsonStr);
    return vocabData;
  } catch (e) {
    throw new Error('解析词汇失败，请重试');
  }
}

// 为自定义主题生成随机词汇（兜底方案）
function generateCustomVocabularies(theme) {
  const genericPeople = ['rén 人', 'nán rén 男人', 'nǚ rén 女人', 'hái zi 孩子', 'lǎo rén 老人'];
  const genericItems = ['dōng xi 东西', 'wù pǐn 物品', 'gōng jù 工具', 'yòng pǐn 用品', 'shí wù 食物'];
  const genericEnv = ['dì fang 地方', 'kōng jiān 空间', 'huán jìng 环境', 'chǎng suǒ 场所'];

  return {
    people: genericPeople.slice(0, 3),
    items: genericItems.slice(0, 6),
    environment: genericEnv.slice(0, 5)
  };
}

// 生成词汇列表（异步）
async function generateVocabularies(theme) {
  let scene;

  // 精确匹配
  if (SCENES[theme]) {
    scene = SCENES[theme];
  } else {
    // 模糊匹配：在SCENES的key中查找包含theme的
    const matchedKey = Object.keys(SCENES).find(key =>
      key.includes(theme) || theme.includes(key)
    );
    if (matchedKey) {
      scene = SCENES[matchedKey];
    } else {
      // 自定义主题：调用DeepSeek AI生成词汇
      scene = await generateVocabulariesByAI(theme);
    }
  }

  const vocabList = [];

  // 人物（黄色）
  scene.people.forEach(word => {
    vocabList.push({ word, type: 'people', tag: '人物' });
  });

  // 物品（蓝色）
  scene.items.forEach(word => {
    vocabList.push({ word, type: 'items', tag: '物品' });
  });

  // 环境（绿色）
  scene.environment.forEach(word => {
    vocabList.push({ word, type: 'environment', tag: '环境' });
  });

  // 随机打乱并限制数量
  return vocabList.sort(() => Math.random() - 0.5).slice(0, 16);
}

// 渲染词汇卡片
function renderVocabularies() {
  vocabGrid.innerHTML = '';

  currentVocabularies.forEach((vocab, index) => {
    const card = document.createElement('div');
    card.className = `vocab-card ${vocab.type}`;

    const [pinyin, hanzi] = vocab.word.split(' ');

    card.innerHTML = `
      <div class="vocab-tag">${vocab.tag}</div>
      <div class="vocab-pinyin">${pinyin}</div>
      <div class="vocab-hanzi">${hanzi}</div>
    `;

    vocabGrid.appendChild(card);
  });

  vocabPreviewSection.classList.remove('hidden');
}

// ==================== Prompt生成 ====================

function generatePrompt(theme, vocabularies) {
  // 按类型分组
  const peopleWords = vocabularies.filter(v => v.type === 'people').map(v => v.word);
  const itemWords = vocabularies.filter(v => v.type === 'items').map(v => v.word);
  const envWords = vocabularies.filter(v => v.type === 'environment').map(v => v.word);

  const prompt = `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${theme}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${peopleWords.slice(0, 4).join(', ')}

**2. 常见物品/工具：**
${itemWords.slice(0, 6).join(', ')}

**3. 环境与装饰：**
${envWords.slice(0, 5).join(', ')}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

  return prompt;
}

// ==================== API调用 ====================

async function createTask(prompt) {
  const apiKey = getApiKey();
  const response = await fetch(`${API_BASE}/jobs/createTask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'nano-banana-pro',
      input: {
        prompt: prompt,
        aspect_ratio: '3:4',
        resolution: '2K',
        output_format: 'png'
      }
    })
  });

  const data = await response.json();
  if (data.code !== 200) {
    throw new Error(data.msg || '创建任务失败');
  }
  return data.data.taskId;
}

async function queryTaskStatus(taskId) {
  const apiKey = getApiKey();
  const response = await fetch(`${API_BASE}/jobs/recordInfo?taskId=${taskId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${apiKey}`
    }
  });

  const data = await response.json();
  if (data.code !== 200) {
    throw new Error(data.msg || '查询状态失败');
  }
  return data.data;
}

async function pollTask(taskId) {
  return new Promise((resolve, reject) => {
    const interval = setInterval(async () => {
      try {
        const result = await queryTaskStatus(taskId);

        if (result.state === 'success') {
          clearInterval(interval);
          const resultData = JSON.parse(result.resultJson);
          resolve(resultData.resultUrls[0]);
        } else if (result.state === 'fail') {
          clearInterval(interval);
          reject(new Error(result.failMsg || '生成失败'));
        }
      } catch (err) {
        clearInterval(interval);
        reject(err);
      }
    }, 3000);
  });
}

// ==================== 事件处理 ====================

// 页面加载
window.addEventListener('DOMContentLoaded', () => {
  const savedKey = getApiKey();
  if (savedKey) {
    apiKeyInput.value = savedKey;
  }
  const savedDeepseekKey = getDeepseekApiKey();
  if (savedDeepseekKey) {
    deepseekApiKeyInput.value = savedDeepseekKey;
  }
});

// 保存API Key
saveKeyBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  if (!key) {
    showToast('请输入API Key');
    return;
  }
  saveApiKey(key);
  showToast('API Key 已保存');
});

// 保存DeepSeek API Key
saveDeepseekKeyBtn.addEventListener('click', () => {
  const key = deepseekApiKeyInput.value.trim();
  if (!key) {
    showToast('请输入DeepSeek API Key');
    return;
  }
  saveDeepseekApiKey(key);
  showToast('DeepSeek API Key 已保存');
});

// 主题卡片点击
themeCards.forEach(card => {
  card.addEventListener('click', async () => {
    // 移除其他卡片的active状态
    themeCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    currentTheme = card.dataset.theme;

    // 处理自定义主题
    if (currentTheme === '自定义') {
      customThemeSection.classList.remove('hidden');
      vocabPreviewSection.classList.add('hidden');
    } else {
      customThemeSection.classList.add('hidden');
      // 自动生成词汇
      try {
        currentVocabularies = await generateVocabularies(currentTheme);
        renderVocabularies();
      } catch (err) {
        showToast('生成词汇失败: ' + err.message);
      }
    }
  });
});

// 自定义主题确认按钮
confirmCustomBtn.addEventListener('click', async () => {
  const theme = customThemeInput.value.trim();
  if (!theme) {
    showToast('请输入自定义主题');
    return;
  }

  // 显示加载状态
  confirmCustomBtn.disabled = true;
  confirmCustomBtn.textContent = '生成中...';

  try {
    currentVocabularies = await generateVocabularies(theme);
    renderVocabularies();
  } catch (err) {
    showToast('生成词汇失败: ' + err.message);
  } finally {
    confirmCustomBtn.disabled = false;
    confirmCustomBtn.textContent = '确认';
  }
});

// 重新生成词汇
regenerateVocabBtn.addEventListener('click', async () => {
  const theme = currentTheme === '自定义' ? customThemeInput.value.trim() : currentTheme;
  if (!theme) {
    showToast('请先选择或输入主题');
    return;
  }

  // 显示加载状态
  regenerateVocabBtn.disabled = true;
  regenerateVocabBtn.textContent = '生成中...';

  try {
    currentVocabularies = await generateVocabularies(theme);
    renderVocabularies();
  } catch (err) {
    showToast('生成词汇失败: ' + err.message);
  } finally {
    regenerateVocabBtn.disabled = false;
    regenerateVocabBtn.textContent = '重新生成词汇';
  }
});

// 生成识字小报
generatePosterBtn.addEventListener('click', async () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    showToast('请先设置API Key');
    return;
  }

  const theme = currentTheme === '自定义' ? customThemeInput.value.trim() : currentTheme;
  if (!theme) {
    showToast('请先选择或输入主题');
    return;
  }

  if (currentVocabularies.length === 0) {
    showToast('请先生成词汇');
    return;
  }

  // 禁用按钮
  generatePosterBtn.disabled = true;
  generatePosterBtn.textContent = '生成中...';

  // 显示状态
  statusCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  statusArea.innerHTML = `
    <div class="spinner"></div>
    <div class="status-text">正在创建任务...</div>
  `;

  try {
    // 生成Prompt
    const prompt = generatePrompt(theme, currentVocabularies);
    console.log('生成的Prompt:', prompt);

    // 创建任务
    const taskId = await createTask(prompt);

    // 轮询结果
    statusArea.innerHTML = `
      <div class="spinner"></div>
      <div class="status-text">正在生成图片，请稍候...</div>
    `;
    const imageUrl = await pollTask(taskId);

    // 显示结果
    resultImage.src = imageUrl;
    statusCard.classList.add('hidden');
    resultCard.classList.remove('hidden');

  } catch (err) {
    statusArea.innerHTML = `
      <div class="error-text">生成失败: ${err.message}</div>
    `;
  } finally {
    generatePosterBtn.disabled = false;
    generatePosterBtn.textContent = '生成识字小报';
  }
});

// 下载图片
downloadBtn.addEventListener('click', () => {
  const url = resultImage.src;
  if (url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = `儿童识字小报_${currentTheme}.png`;
    a.click();
  }
});

// 新建小报
newPosterBtn.addEventListener('click', () => {
  statusCard.classList.add('hidden');
  resultCard.classList.add('hidden');
  vocabPreviewSection.classList.add('hidden');
  themeCards.forEach(c => c.classList.remove('active'));
  currentTheme = '';
  currentVocabularies = [];
});
