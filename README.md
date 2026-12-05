# next-app

起 Next.js 新项目用的起步模板：环境、组件体系、分析埋点都配好，clone 下来改个名直接写业务。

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

## 结构

```
app/            # 路由与全局样式
components/     # 业务组件 + ui/（shadcn 生成物）
lib/utils.ts    # cn() 工具
```

它不是组件库也不是脚手架工具，就是一个配好环境的空项目。
