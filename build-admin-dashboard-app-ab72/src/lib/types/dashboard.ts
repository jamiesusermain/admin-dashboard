export type TrendDirection = "up" | "down";

export type Kpi = {
  id: string;
  label: string;
  value: number;
  change: number;
  trend: TrendDirection;
  goalDirection?: TrendDirection;
  subtitle?: string;
  icon: string;
  unit?: "currency" | "number" | "percent";
};

export type RevenuePoint = {
  month: string;
  current: number;
  target: number;
};

export type ChannelMetric = {
  channel: string;
  revenue: number;
  change: number;
};

export type Order = {
  id: string;
  customer: string;
  status: "Pending" | "Processing" | "Shipped" | "Delayed" | "Paid";
  value: number;
  dueDate: string;
  fulfillment: number;
  channel: string;
};

export type ActivityItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "alert" | "payment" | "workflow" | "integration";
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  focus: string;
  avatar: string;
  score: number;
  tasks: number;
  blockers: number;
  trend: TrendDirection;
  trendValue: number;
};

export type Goal = {
  id: string;
  title: string;
  value: number;
  target: number;
  unit: string;
};
