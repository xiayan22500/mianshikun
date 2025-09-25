## 面试坤刷题平台（前端）

基于 Next.js 13+ App Router、Ant Design Pro 生态与 Redux 的前端项目。

仓库地址（Gitee）：`https://gitee.com/chen22500/mianshikun`

### 功能特性
- 顶部导航布局（`ProLayout`）与全局操作区
- 自定义全局底部栏 `GlobalFooter`
- 权限控制（`ACCESS_ENUM`），支持管理员视图
- 用户登录态初始化（支持“测试登录”逻辑）
- API 请求封装（Axios 拦截器、统一错误处理）

### 技术栈
- Next.js 13+（App Router）
- React 18、TypeScript
- Ant Design / `@ant-design/pro-components`
- Redux Toolkit（应用状态管理）
- Axios（HTTP 请求）

### 目录结构（节选）
```text
src/
  access/                # 权限枚举与校验
  api/                   # OpenAPI 生成的接口方法
  app/                   # Next.js App Router 入口
    layout.tsx           # 全局 Layout 与初始化逻辑
  components/
    GlobalFooter/        # 自定义底部栏
  layouts/
    BasicLayout/         # 基础布局（ProLayout 封装）
  libs/
    request.ts           # Axios 实例与拦截器
stores/                  # Redux store 与切片
config/menu.tsx          # 顶部菜单配置
```

### 安装与运行
```bash
npm install
npm run dev
# 访问 http://localhost:3000
```

### 关键配置
- 路径别名
  - 在 `tsconfig.json` 中使用：
    - `"baseUrl": "."`
    - `"paths": { "@/*": ["./*"] }`
  - 因此 `@/src/...` 指向 `src` 下的资源，例如：
    - `@/src/layouts/BasicLayout`
    - `@/src/libs/request`

- 后端接口地址
  - 参见 `src/libs/request.ts`：
    - `baseURL: "http://localhost:8101"`
  - 若后端地址有变更，请同步修改此处。

### 布局与路由
- 全局布局：`src/app/layout.tsx`
  - `Provider` 包裹全局 Redux Store
  - `InitLayout` 负责初始化登录态
  - `BasicLayout` 提供顶部导航、菜单、操作区和底部栏
- 顶部菜单：`config/menu.tsx`
- 页面示例：`src/app/questions/page.tsx`、`src/app/banks/page.tsx`

### 权限与测试登录
- 权限枚举：`src/access/accessEnum.ts`（`ADMIN` / `USER` / `NOT_LOGIN`）
- 校验方法：`src/access/checkAccess.ts`
- 初始化登录：`src/app/layout.tsx` 中的 `InitLayout`
  - 会调用 `getLoginUserUsingGet()` 获取后端登录态
  - 若未登录，可启用“测试登录”以管理员身份进入：
    - 在 `InitLayout` 中取消注释 `setTimeout` 片段，3 秒后自动 `dispatch(setLoginUser(testUser))`

### 全局底部栏与 Gitee 图标
- 自定义底部栏组件：`src/components/GlobalFooter`
  - 已通过 `BasicLayout` 的 `footerRender` 挂载
  - 若样式冲突，请避免在 `.global-footer` 中使用绝对定位
- 顶部操作区 Gitee 图标
  - 已替换为指向仓库 `https://gitee.com/chen22500/mianshikun`
  - 位置在 `src/layouts/BasicLayout/index.tsx` 的 `actionsRender`

### 文件上传注意事项
- 参见 `src/api/fileController.ts`：
  - 使用 `FormData` 与 `Content-Type: multipart/form-data`
  - 不使用 Ant Design Pro 的 `requestType` 字段（Axios 不支持）

### 常见问题
- 导入“爆红”/别名失效
  - 确认使用 `@/src/...` 形式与 `tsconfig.json` 的别名匹配
  - 或将 `paths` 改为 `"@/*": ["src/*"]` 并统一项目导入
- 底部栏未显示
  - 确认 `footerRender={() => <GlobalFooter />}` 已生效
  - 避免底部栏组件内使用 `position: absolute; bottom: 0;`
- 测试登录无效
  - 确认 `InitLayout` 已包裹在 `Provider` 内并处于页面树中
  - 若仅用于本地调试，取消注释“测试登录”定时逻辑

### 脚本
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

### 许可证
根据业务需要自行添加（例如 MIT）。


