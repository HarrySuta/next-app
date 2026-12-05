# next-app

Next.js 起步模板，预配置开发环境、组件体系与分析埋点，克隆后修改项目名即可开发。

## 已配置

- Next.js 16.3（App Router）+ React 19 + TypeScript 5.7
- Tailwind CSS v4（PostCSS 插件方式，无 tailwind.config）
- Base UI + shadcn 组件体系：`components.json` 就绪，`pnpm dlx shadcn@latest add button` 直接加组件
- `@vercel/analytics` 预埋
- pnpm（lockfile 已提交）

## 使用

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

## 构建

```bash
pnpm build
pnpm start
```

## 部署

Vercel 导入仓库即可（自动识别 Next.js）；其他平台执行 `pnpm build` 后启动 `pnpm start`。

## 结构

```
app/            # 路由与全局样式
components/     # 业务组件 + ui/（shadcn 生成物）
lib/utils.ts    # cn() 工具
```
