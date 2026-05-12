# 标书自动生成系统

一个基于 Vue 3 和 Node.js 的智能标书自动生成系统，支持招标文件上传、智能目录生成、**AI大模型内容生成**和一键导出Word标书。

## ✨ 核心亮点

🤖 **AI智能生成** - 集成大模型API，一键智能生成专业标书内容  
📁 **多格式支持** - 支持PDF、Word、TXT等多种招标文件格式  
🎨 **可视化编辑** - 拖拽式操作，实时预览，简单易用  
⚡ **快速导出** - 自动生成规范的Word标书文档

## 功能特点

### 📁 文件上传
- 支持多种格式：PDF、DOC、DOCX、TXT
- 拖拽上传，操作简便
- 文件大小上限：50MB

### 🤖 AI智能生成（新增）
- **AI一键生成全部内容** - 自动为所有章节生成专业内容
- **单章节AI生成** - 针对特定章节生成内容
- **智能分析招标要求** - 自动提取关键信息
- **内容润色优化** - AI优化文字表达
- **兼容多种大模型** - 支持OpenAI、Azure、国内大模型等

### 🔍 智能解析  
- 自动解析招标文件内容
- 智能提取关键信息
- 生成标准标书目录结构

### ✏️ 灵活编辑
- 可视化目录编辑
- 支持章节增删改查
- 实时内容预览

### 📄 一键生成
- 自动生成专业Word文档
- 标准格式排版
- 支持下载导出

## 📸 界面展示

系统采用现代化设计风格，操作流程清晰，界面美观易用。

### 步骤一：上传招标文件

支持拖拽上传，自动识别文件类型并解析内容。

![上传招标文件](1上传招标文件.jpg)

**功能特点：**
- 🎯 拖拽上传，操作便捷
- 📄 支持PDF、Word、TXT等多种格式
- 🔍 自动解析招标文件内容
- ⚡ 实时显示文件信息

---

### 步骤二：生成和编辑目录

系统自动生成标准标书目录，支持AI智能生成内容。

![生成和编辑目录](2生成和编辑目录.jpg)

**功能特点：**
- 🤖 **AI一键生成全部内容** - 智能填充所有章节
- ✨ **单章节AI生成** - 精准生成特定内容
- ✏️ 可视化编辑，支持折叠展开
- 📝 实时保存，自动同步
- 🎯 章节拖拽排序

---

### 步骤三：完善项目信息

填写项目基本信息，系统将自动生成标书封面。

![完善项目信息](3完善项目信息.jpg)

**功能特点：**
- 📋 表单验证，确保数据完整
- 📅 日期选择器，操作便捷
- 💾 自动保存，防止丢失
- 🎨 清晰的字段说明

---

### 步骤四：生成标书文档

一键生成专业的Word标书文档，支持在线下载。

![生成标书](4生成标书.jpg)

**功能特点：**
- 📄 自动生成规范Word文档
- 📥 一键下载，格式完整
- 🔄 支持重新生成
- ✅ 生成信息实时展示

---

> 💡 **提示**：所有操作均支持实时预览，修改即时生效，确保生成的标书符合您的要求。

> 📖 **查看详细说明**：[界面功能详细说明文档 →](SCREENSHOTS.md)

## 技术栈

### 前端
- **Vue 3** - 渐进式JavaScript框架
- **Element Plus** - Vue 3 组件库
- **Vite** - 下一代前端构建工具
- **Pinia** - Vue 状态管理
- **Axios** - HTTP客户端

### 后端
- **Node.js** - JavaScript运行环境
- **Express** - Web应用框架
- **Multer** - 文件上传中间件
- **docx** - Word文档生成库
- **pdf-parse** - PDF解析库
- **mammoth** - Word文档解析库
- **OpenAI API** - AI大模型接口（兼容多种提供商）

## 项目结构

```
tender/
├── backend/              # 后端服务
│   ├── src/
│   │   ├── routes/       # 路由定义
│   │   ├── controllers/  # 控制器
│   │   ├── services/     # 业务逻辑
│   │   └── utils/        # 工具函数
│   ├── uploads/          # 上传文件存储
│   ├── generated/        # 生成文件存储
│   ├── package.json
│   └── server.js         # 入口文件
│
├── frontend/             # 前端应用
│   ├── src/
│   │   ├── components/   # Vue组件
│   │   ├── views/        # 页面视图
│   │   ├── stores/       # 状态管理
│   │   ├── api/          # API接口
│   │   ├── utils/        # 工具函数
│   │   ├── App.vue       # 根组件
│   │   └── main.js       # 入口文件
│   ├── public/           # 静态资源
│   ├── index.html
│   ├── package.json
│   └── vite.config.js    # Vite配置
│
└── README.md             # 项目文档
```

## 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装步骤

#### 1. 克隆项目
```bash
cd tender
```

#### 2. 安装后端依赖
```bash
cd backend
npm install
```

#### 3. 安装前端依赖
```bash
cd ../frontend
npm install
```

### 运行项目

#### 启动后端服务（首次需安装依赖）
```bash
cd backend
npm install  # 首次运行需要安装依赖
npm run dev
```
后端服务将运行在 `http://localhost:3000`

#### 启动前端开发服务器
```bash
cd frontend
npm install  # 首次运行需要安装依赖
npm run dev
```
前端应用将运行在 `http://localhost:8080`

### AI功能配置（可选）

如需使用AI生成功能，需要配置大模型API：

1. 在 `backend` 目录下创建 `.env` 文件（参考 `.env.example`）
2. 配置以下环境变量：

```env
# AI大模型配置
AI_API_KEY=your-api-key-here          # 必填：AI服务的API密钥
AI_BASE_URL=https://api.openai.com/v1 # 可选：API地址
AI_MODEL=gpt-3.5-turbo                 # 可选：使用的模型
AI_ENABLED=true                        # 可选：是否启用AI功能
```

**支持的AI服务：**
- OpenAI GPT-3.5/GPT-4
- Azure OpenAI
- 国内大模型（通过兼容OpenAI格式的网关）
- 本地大模型（如Ollama等）

### 生产部署

#### 构建前端
```bash
cd frontend
npm run build
```

#### 启动后端生产服务
```bash
cd backend
npm start
```

## 使用说明

### 操作流程

1. **上传招标文件**
   - 点击上传区域或拖拽文件
   - 支持 PDF、Word、TXT 格式
   - 点击"上传并解析文件"

2. **编辑标书目录**（支持AI生成）
   - 系统自动生成标准目录结构
   - 🤖 **AI一键生成** - 点击"AI一键生成全部内容"自动填充
   - 🤖 **单章节生成** - 对单个章节点击"AI生成"按钮
   - 可手动编辑章节标题和内容
   - 支持添加、删除章节

3. **完善项目信息**
   - 填写项目名称、投标单位
   - 设置日期和联系方式
   - 添加备注说明

4. **生成标书文档**
   - 点击"一键生成标书"
   - 系统自动生成 Word 文档
   - 下载标书文件

## API 接口

### 基础接口

#### 文件上传
```
POST /api/tender/upload
Content-Type: multipart/form-data
```

#### 文件解析
```
POST /api/tender/parse
Body: { filename: string }
```

#### 生成目录
```
POST /api/tender/generate-catalog
Body: { content: string, projectName?: string }
```

#### 生成文档
```
POST /api/tender/generate-document
Body: { catalog: Array, projectInfo: Object }
```

#### 下载文件
```
GET /api/tender/download/:filename
```

### AI功能接口

#### AI生成单个章节内容
```
POST /api/tender/ai/generate-section
Body: { 
  sectionTitle: string,   # 章节标题
  context: string,        # 招标文件内容
  projectName?: string    # 项目名称
}
```

#### AI批量生成目录内容
```
POST /api/tender/ai/generate-catalog
Body: { 
  catalog: Array,         # 目录结构
  context: string,        # 招标文件内容
  projectName?: string    # 项目名称
}
```

#### AI润色内容
```
POST /api/tender/ai/polish-content
Body: { content: string }
```

#### AI分析招标文件
```
POST /api/tender/ai/analyze-requirements
Body: { content: string }
```

#### 检查AI服务状态
```
GET /api/tender/ai/status
```

## 配置说明

### 后端配置
- 端口：可通过环境变量 `PORT` 设置，默认 3000
- 文件大小限制：50MB
- 上传目录：`backend/uploads`
- 生成目录：`backend/generated`

### 前端配置
- 开发端口：8080
- API代理：自动代理 `/api` 到后端服务
- 构建输出：`frontend/dist`

### AI配置（可选）
- API密钥：通过 `.env` 文件配置
- 支持的模型：GPT-3.5、GPT-4及兼容模型
- 超时设置：批量生成2分钟，单次生成60秒

## 常见问题

### Q: 上传文件失败？
A: 检查文件格式和大小，确保在支持范围内。

### Q: 无法生成文档？
A: 确保填写了必填的项目信息。

### Q: 解析PDF失败？
A: 某些加密或扫描版PDF可能无法解析，建议使用 Word 或 TXT 格式。

### Q: AI功能无法使用？
A: 
1. 检查 `backend/.env` 文件是否正确配置了 `AI_API_KEY`
2. 确认API密钥有效且有足够额度
3. 检查网络连接是否正常
4. 查看后端日志获取详细错误信息

### Q: AI生成速度慢？
A: 
1. AI批量生成需要1-2分钟，这是正常现象
2. 网络延迟会影响生成速度
3. 可以使用单章节生成，速度更快

### Q: 如何使用国内大模型？
A: 在 `.env` 文件中配置：
```env
AI_BASE_URL=你的大模型网关地址
AI_API_KEY=你的API密钥
AI_MODEL=模型名称
```

## 开发计划

- [x] AI智能内容生成 ✅
- [x] AI批量生成功能 ✅
- [x] AI单章节生成 ✅
- [ ] 支持更多文件格式
- [ ] 模板库管理
- [ ] 在线预览功能
- [ ] 多人协作编辑
- [ ] 历史版本管理
- [ ] AI内容润色优化
- [ ] 自定义标书模板

## 📚 相关文档

- **[README.md](README.md)** - 项目完整说明文档（当前文档）
- **[SCREENSHOTS.md](SCREENSHOTS.md)** - 界面功能详细说明，包含每个界面的操作指南
- **[AI_CONFIG.md](AI_CONFIG.md)** - AI大模型配置详细指南
- **[QUICKSTART.md](QUICKSTART.md)** - 快速启动指南

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交 Issue。
