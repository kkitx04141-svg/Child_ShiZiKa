# 儿童识字小报生成器

一款纯前端的儿童识字小报生成工具，使用 AI 自动生成适合 5-9 岁儿童的识字词汇和配图小报。

## 功能特点

- **主题选择**：预置 10 个常见场景（超市、医院、公园、学校、家庭、动物园、海边、餐厅、图书馆、游乐场）
- **自定义主题**：支持输入任意主题，AI 自动生成相关词汇
- **词汇预览**：彩色卡片展示拼音 + 汉字 + 分类标签
- **AI 生图**：一键生成儿童识字小报图片

## 快速开始

### 1. 打开应用

直接在浏览器中打开 `index.html` 文件：

```bash
# Windows
start index.html

# 或使用本地服务器
npx serve .
```

### 2. 配置 API Key

首次使用需要配置两个 API Key：

| API Key | 用途 | 获取地址 |
|---------|------|----------|
| Nano Banana Pro API Key | 生成识字小报图片 | [kie.ai/api-key](https://kie.ai/api-key) |
| DeepSeek API Key | 生成自定义主题词汇 | [platform.deepseek.com](https://platform.deepseek.com/) |

### 3. 生成小报

1. 选择预置主题或输入自定义主题
2. 查看词汇预览（可点击"重新生成词汇"换一批）
3. 点击"生成识字小报"
4. 等待生成完成后下载图片

## 项目结构

```
ErTongShiZiKa/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 核心逻辑
├── ai-docs/
│   ├── api-nano-bana-pro.md  # Banana Pro API 文档
│   └── prompt.md             # 提示词模板
├── CLAUDE.md           # Claude Code 项目说明
└── README.md           # 本文件
```

## 技术栈

- HTML5 + CSS3 + JavaScript (ES6+)
- 无框架依赖，纯原生实现
- API Key 存储在浏览器 localStorage

## 扩展场景

如需添加新的预置场景，编辑 `js/app.js` 中的 `SCENES` 对象：

```javascript
SCENES['新场景'] = {
  people: ['pīn yīn 拼音', ...],      // 人物词汇
  items: ['pīn yīn 拼音', ...],       // 物品词汇
  environment: ['pīn yīn 拼音', ...]  // 环境词汇
};
```

同时在 `index.html` 中添加对应的主题卡片。

## API 说明

### Nano Banana Pro API

- 异步图片生成 API
- 创建任务 → 轮询状态 → 获取图片 URL
- 文档：`ai-docs/api-nano-bana-pro.md`

### DeepSeek API

- 文本生成 API（OpenAI 兼容格式）
- 用于根据自定义主题生成相关词汇
- 文档：[api-docs.deepseek.com](https://api-docs.deepseek.com/)

## 许可证

MIT License
