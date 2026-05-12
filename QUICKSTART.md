# 标书自动生成系统 - 快速启动指南

## Windows 系统快速启动

### 第一次运行（需要安装依赖）

1. **安装后端依赖**
```powershell
cd backend
npm install
```

2. **安装前端依赖**
```powershell
cd ..\frontend
npm install
```

3. **配置AI功能（可选但推荐）**

如需使用AI生成功能，在 `backend` 目录创建 `.env` 文件：

```powershell
cd ..\backend
copy .env.example .env
```

然后编辑 `.env` 文件，填入你的AI API密钥：
```env
AI_API_KEY=your-api-key-here
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-3.5-turbo
AI_ENABLED=true
```

> 💡 详细配置说明请查看 [AI_CONFIG.md](AI_CONFIG.md)

### 启动服务

#### 方法一：手动启动（推荐用于开发）

**终端1 - 启动后端：**
```powershell
cd backend
npm run dev
```

**终端2 - 启动前端：**
```powershell
cd frontend
npm run dev
```

#### 方法二：使用启动脚本

**Windows批处理脚本（创建 start.bat）：**
```batch
@echo off
echo Starting Tender Generation System...
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 3

echo Starting Frontend Server...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo =======================================
echo Services are starting...
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:8080
echo =======================================
pause
```

### 访问应用

- 前端界面：http://localhost:8080
- 后端API：http://localhost:3000
- 健康检查：http://localhost:3000/health

## 停止服务

在各自的终端窗口中按 `Ctrl + C` 停止服务。

## 生产环境部署

### 1. 构建前端
```powershell
cd frontend
npm run build
```

### 2. 启动后端
```powershell
cd backend
npm start
```

### 3. 使用 Nginx 代理（可选）

配置 Nginx 将前端静态文件和后端 API 代理到同一域名下：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /path/to/tender/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # 后端 API
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 故障排除

### 端口被占用
如果端口 3000 或 8080 被占用：

**查找占用端口的进程：**
```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :8080
```

**结束进程：**
```powershell
taskkill /PID <进程ID> /F
```

### 依赖安装失败
尝试清理缓存后重新安装：
```powershell
npm cache clean --force
npm install
```

### 文件上传失败
确保 `backend/uploads` 和 `backend/generated` 目录存在且有写入权限。

## 注意事项

1. 首次运行需要安装依赖，可能需要几分钟
2. 确保 Node.js 版本 >= 16
3. 开发模式下会启动热重载功能
4. 上传的文件保存在 `backend/uploads` 目录
5. 生成的标书保存在 `backend/generated` 目录

## 更多帮助

查看完整文档：[README.md](README.md)
