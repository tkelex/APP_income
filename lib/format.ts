const cny = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const cnyInt = new Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 0,
});

/** ¥ 1,234.56 */
export function formatCurrency(n: number, withDecimals = true): string {
  return (withDecimals ? cny : cnyInt).format(n);
}

/** +¥ 1,234.56 / -¥ 1,234.56 */
export function formatSigned(n: number, withDecimals = true): string {
  const sign = n > 0 ? "+" : n < 0 ? "-" : "";
  return `${sign}¥ ${(withDecimals ? cny : cnyInt).format(Math.abs(n))}`;
}

/** 04-22 */
export function formatShortDate(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${m}-${d}`;
}

/** 4 月 22 日 · 周三 */
export function formatLongDate(iso: string): string {
  const d = new Date(iso);
  const weekday = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][d.getDay()];
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日 · ${weekday}`;
}

/** Relative friendly label: 今天 / 昨天 / 4 月 20 日 */
export function formatRelativeDate(iso: string, today = new Date()): string {
  const d = new Date(iso);
  const msPerDay = 86400000;
  const diff = Math.floor(
    (today.setHours(0, 0, 0, 0) - new Date(iso).setHours(0, 0, 0, 0)) / msPerDay
  );
  if (diff === 0) return `今天 · ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  if (diff === 1) return `昨天 · ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  return formatLongDate(iso);
}

/** 12.4% */
export function formatPercent(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}
