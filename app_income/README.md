# Flow · 个人财务仪表板

一套为个人财务追踪设计的 React/Next.js + Tailwind 组件骨架。深色模式 + 玻璃态卡片，三个数据色（收入翠绿 / 支出玫红 / 主操作靛蓝）。

## 目录结构

```
app/
├── layout.tsx          # 根布局（挂字体 + globals.css）
├── page.tsx            # 入口 → <AppShell />
└── globals.css         # Tailwind + 全局样式（渐变背景、玻璃态、渐变文字）

components/
├── layout/
│   ├── AppShell.tsx    # 壳：Sidebar + TopBar + 视图切换 + Modal
│   ├── Sidebar.tsx
│   └── TopBar.tsx
├── ui/                 # 无业务原语，可在任何页面复用
│   ├── GlassCard.tsx
│   ├── KpiCard.tsx     # 带 sparkline/delta 的 KPI 卡
│   ├── Sparkline.tsx   # 纯 SVG 迷你折线
│   ├── ProgressBar.tsx
│   └── CategoryChip.tsx
├── dashboard/          # 仪表板视图
│   ├── Dashboard.tsx         # 组合
│   ├── KpiRow.tsx            # 收入/支出/结余三卡
│   ├── TrendChart.tsx        # 12 月双柱 + 结余折线
│   ├── CategoryDonut.tsx     # 环形 + 图例列表
│   ├── RecentTransactions.tsx
│   ├── BudgetProgress.tsx
│   └── UpcomingBills.tsx
├── transactions/
│   ├── TransactionsPage.tsx
│   ├── TransactionsToolbar.tsx
│   └── TransactionsTable.tsx
├── categories/
│   ├── CategoriesPage.tsx
│   ├── CategoryCard.tsx
│   └── SpendingHeatmap.tsx
├── accounts/
│   └── AccountsPage.tsx
└── modals/
    └── AddTransactionModal.tsx

lib/
├── types.ts       # Transaction / Category / Account / MonthlyPoint 等
├── mock-data.ts   # 示例数据（接入真实数据时整个替换即可）
└── format.ts      # 数字/日期格式化

tailwind.config.ts  # 扩展字体、ink 色板、动画 keyframes
```

## 安装与运行

假设你还没有 Next.js 工程，在一个空目录下：

```bash
# 1. 创建 Next.js 14 项目（App Router + TypeScript + Tailwind）
npx create-next-app@latest flow --ts --tailwind --app --eslint --src-dir=false --import-alias "@/*"

# 2. 安装图标库
cd flow
npm install lucide-react
```

然后把本项目的 `app/`、`components/`、`lib/`、`tailwind.config.ts` 拷贝覆盖到新工程，并在 `tsconfig.json` 里确认已有路径别名：

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./*"] }
  }
}
```

启动：

```bash
npm run dev
# → http://localhost:3000
```

## 依赖

- `next` ≥ 14
- `react` ≥ 18
- `tailwindcss` ≥ 3.3
- `lucide-react` — 所有图标
- （可选）`recharts` / `visx` — 若想把 `TrendChart` 换成库实现

## 接入真实数据

目前每个容器组件都直接从 `lib/mock-data.ts` 拉数据，这是为了让骨架开箱即跑。接入后端后，建议的演进路径：

1. 把 `mock-data.ts` 换成 API / 数据库读取（Supabase / Prisma + SQLite）
2. 加一层 `lib/selectors.ts`，从原始 `transactions[]` 派生：
   - `getMonthSummary(month)` → 当月收入/支出/结余
   - `getCategoryBreakdown(month)` → 分类占比
   - `getMonthlyTrend(n)` → 过去 n 个月
   - `getBudgetStatus(month)` → 预算执行情况
3. 把派生结果通过 React Server Components 的 `async function` 直接传给页面组件
4. 写操作（添加交易）用 Server Actions，`AddTransactionModal` 的 `onSubmit` 直接调用

## 建议的数据库 schema（SQLite / Prisma）

```prisma
model Category {
  id        String   @id
  name      String
  type      String   // "income" | "expense"
  color     String
  icon      String
  budget    Decimal?
}

model Account {
  id        String   @id
  name      String
  type      String
  balance   Decimal  @default(0)
}

model Transaction {
  id           String   @id @default(cuid())
  type         String   // "income" | "expense" | "transfer"
  amount       Decimal
  description  String
  date         DateTime
  note         String?
  isRecurring  Boolean  @default(false)
  categoryId   String
  accountId    String
  category     Category @relation(fields: [categoryId], references: [id])
  account      Account  @relation(fields: [accountId], references: [id])

  @@index([date])
  @@index([categoryId, date])
}
```

## 设计 tokens 速查

- 背景：`#0a0b12` + 两条径向渐变（右上 indigo、左下 emerald）
- 卡片：`.glass` + `.ring-soft`（玻璃态 + 内层高光 + 外层软阴影）
- 数字色：`text-emerald-400`（收入）/ `text-rose-300`（支出）/ `text-slate-100`（中性）
- 数字专用：`.num` 类（tabular-nums + 负字距）
- 渐变文字：`.text-gradient-emerald / -rose / -indigo` 用在大号 KPI 数字上
- 圆角：卡片 `rounded-2xl`，按钮/chip `rounded-lg`
- 间距：页面左右 `px-8`，卡片间距 `gap-5`
