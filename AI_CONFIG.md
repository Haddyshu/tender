# AI大模型配置指南

## 支持的AI服务提供商

本系统支持任何兼容OpenAI API格式的大模型服务，包括：

### 1. OpenAI 官方
```env
AI_API_KEY=sk-xxx...
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-3.5-turbo
```

### 2. Azure OpenAI
```env
AI_API_KEY=your-azure-key
AI_BASE_URL=https://your-resource.openai.azure.com/openai/deployments/your-deployment
AI_MODEL=gpt-35-turbo
```

### 3. 国内大模型（通义千问、小米等）
通过兼容OpenAI格式的网关服务：
```env
AI_API_KEY=your-gateway-key
AI_BASE_URL=https://your-gateway.com/v1
AI_MODEL=qwen-turbo
```

### 4. 本地大模型（Ollama）
```env
AI_API_KEY=ollama
AI_BASE_URL=http://localhost:11434/v1
AI_MODEL=llama2
```

## 配置步骤

### 1. 复制配置文件
```bash
cd backend
cp .env.example .env
```

### 2. 编辑 .env 文件
使用文本编辑器打开 `.env` 文件，填入你的配置：

```env
# 必填：API密钥
AI_API_KEY=your-api-key-here

# 可选：API地址（默认OpenAI）
AI_BASE_URL=https://api.openai.com/v1

# 可选：模型名称
AI_MODEL=gpt-3.5-turbo

# 可选：生成参数
AI_MAX_TOKENS=2000
AI_TEMPERATURE=0.7

# 可选：启用/禁用AI功能
AI_ENABLED=true
```

### 3. 重启后端服务
```bash
npm run dev
```

## 获取API密钥

### OpenAI
1. 访问 https://platform.openai.com/
2. 注册账号并登录
3. 进入 API Keys 页面
4. 创建新的API密钥

### 国内大模型网关
推荐使用：
- API2D (https://api2d.com)
- OpenAI-SB (https://openai-sb.com)
- 其他兼容OpenAI格式的服务

## 测试AI功能

### 1. 检查服务状态
访问：http://localhost:3000/api/tender/ai/status

### 2. 在前端测试
1. 上传招标文件
2. 在目录编辑页面点击"AI服务状态"按钮
3. 看到"AI服务正常"表示配置成功

## 费用说明

### OpenAI 定价（参考）
- GPT-3.5-turbo: ~$0.002/1K tokens
- GPT-4: ~$0.03/1K tokens

### 预估成本
- 生成一份标书（约6章节）：0.01-0.1 美元
- 批量生成所有内容：0.05-0.3 美元

### 成本优化建议
1. 使用GPT-3.5-turbo模型（性价比高）
2. 仅对关键章节使用AI生成
3. 利用国内大模型（价格更低）
4. 使用本地大模型（完全免费）

## 故障排除

### 错误：API key not valid
- 检查API密钥是否正确
- 确认API密钥未过期
- 验证账户余额是否充足

### 错误：Connection timeout
- 检查网络连接
- 尝试使用代理
- 增加超时时间设置

### 错误：Model not found
- 确认模型名称正确
- 检查账户是否有该模型的访问权限

## 安全建议

1. **不要**将 `.env` 文件提交到Git仓库
2. 定期轮换API密钥
3. 限制API密钥的使用额度
4. 在生产环境使用专用密钥
5. 监控API使用情况

## 高级配置

### 自定义提示词
编辑 `backend/src/services/aiService.js` 中的 `buildPrompt` 函数

### 调整生成参数
```env
AI_MAX_TOKENS=3000      # 增加生成内容长度
AI_TEMPERATURE=0.9      # 增加创造性（0-1）
```

### 并发控制
修改 `aiService.js` 中的延迟时间：
```javascript
await new Promise(resolve => setTimeout(resolve, 1000)); // 增加到1秒
```
