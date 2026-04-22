# Flow · 个人财务仪表板

一个基于 Next.js App Router、TypeScript 和 Tailwind CSS 构建的个人财务仪表板示例项目。界面采用深色背景、玻璃态卡片和高对比数据色，当前使用 `lib/mock-data.ts` 提供演示数据。

![Flow dashboard preview](./bill_dashboard.png)

## 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

其他常用命令：

```bash
npm run build
npm run lint
npm run start
```

## 项目结构

```text
app/                App Router 入口与全局样式
components/         按功能划分的 UI 组件
  layout/           应用外壳、侧边栏、顶栏
  dashboard/        仪表板视图
  transactions/     交易记录视图
  categories/       分类分析视图
  accounts/         账户视图
  modals/           弹窗交互
  ui/               可复用基础组件
lib/                类型、格式化工具、演示数据
tailwind.config.ts  Tailwind 主题扩展
```

## 当前数据流

- `lib/types.ts` 定义核心领域类型。
- `lib/mock-data.ts` 提供分类、账户、交易、趋势、预算和 upcoming 数据。
- `lib/format.ts` 提供金额和日期格式化函数。
- `components/layout/AppShell.tsx` 维护当前视图与“添加交易”弹窗状态。

当前项目重点是展示界面结构与组件组织方式，因此大多数组件直接从 `lib/mock-data.ts` 读取数据。

## 后续接入真实数据

如果要把这个示例继续演进成真实应用，建议按下面的顺序推进：

1. 用 API / 数据库替换 `lib/mock-data.ts`
2. 增加 selectors 层，从原始 `transactions[]` 派生月度汇总、分类占比和预算状态
3. 读操作放到 React Server Components
4. 写操作通过 Server Actions 接入 `AddTransactionModal`

## 仓库说明

- `CLAUDE.md` 提供给 Claude Code 的仓库协作说明。
- `.claude/` 被 `.gitignore` 排除，不会上传本地 Claude 配置。
