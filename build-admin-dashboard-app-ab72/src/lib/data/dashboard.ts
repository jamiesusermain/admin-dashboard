import type {
  ActivityItem,
  ChannelMetric,
  Goal,
  Kpi,
  Order,
  RevenuePoint,
  TeamMember,
} from "@/lib/types/dashboard";

export const kpis: Kpi[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: 124500,
    change: 12.4,
    trend: "up",
    goalDirection: "up",
    subtitle: "vs last 30 days",
    icon: "Coins",
    unit: "currency",
  },
  {
    id: "orders",
    label: "Orders",
    value: 1842,
    change: 5.6,
    trend: "up",
    goalDirection: "up",
    subtitle: "Avg. fulfillment 96%",
    icon: "ShoppingBag",
    unit: "number",
  },
  {
    id: "retention",
    label: "Net Retention",
    value: 137,
    change: -2.1,
    trend: "down",
    goalDirection: "up",
    subtitle: "Target 140%",
    icon: "Activity",
    unit: "percent",
  },
  {
    id: "support",
    label: "Open Tickets",
    value: 42,
    change: -18.0,
    trend: "down",
    goalDirection: "down",
    subtitle: "Avg. time 1h 12m",
    icon: "LifeBuoy",
    unit: "number",
  },
];

export const revenueTrend: RevenuePoint[] = [
  { month: "Jan", current: 92000, target: 88000 },
  { month: "Feb", current: 101200, target: 91000 },
  { month: "Mar", current: 113400, target: 102000 },
  { month: "Apr", current: 109800, target: 108000 },
  { month: "May", current: 118900, target: 112000 },
  { month: "Jun", current: 124500, target: 118000 },
];

export const channelMetrics: ChannelMetric[] = [
  { channel: "Self-Serve", revenue: 54000, change: 8.3 },
  { channel: "Sales", revenue: 39800, change: 5.1 },
  { channel: "Partners", revenue: 20600, change: -1.8 },
  { channel: "Marketplace", revenue: 10100, change: 12.2 },
];

export const orders: Order[] = [
  {
    id: "INV-1045",
    customer: "Nova Logistics",
    status: "Shipped",
    value: 12500,
    dueDate: "2025-01-12",
    fulfillment: 98,
    channel: "Sales",
  },
  {
    id: "INV-1046",
    customer: "Studio Meridian",
    status: "Processing",
    value: 8100,
    dueDate: "2025-01-15",
    fulfillment: 88,
    channel: "Partners",
  },
  {
    id: "INV-1047",
    customer: "Atlas Retail",
    status: "Pending",
    value: 6400,
    dueDate: "2025-01-18",
    fulfillment: 73,
    channel: "Marketplace",
  },
  {
    id: "INV-1048",
    customer: "Delta Health",
    status: "Paid",
    value: 15400,
    dueDate: "2025-01-05",
    fulfillment: 100,
    channel: "Sales",
  },
  {
    id: "INV-1049",
    customer: "Orbit Analytics",
    status: "Delayed",
    value: 5600,
    dueDate: "2024-12-28",
    fulfillment: 41,
    channel: "Self-Serve",
  },
];

export const activityItems: ActivityItem[] = [
  {
    id: "activity-1",
    title: "Workflow automation triggered",
    description: "Procurement approval synced to NetSuite",
    timestamp: "4 min ago",
    type: "workflow",
  },
  {
    id: "activity-2",
    title: "High risk alert",
    description: "Delayed fulfillment for Atlas Retail",
    timestamp: "12 min ago",
    type: "alert",
  },
  {
    id: "activity-3",
    title: "Payment received",
    description: "$8.2k via ACH from Delta Health",
    timestamp: "38 min ago",
    type: "payment",
  },
  {
    id: "activity-4",
    title: "Integration synced",
    description: "Updated 42 records from Salesforce",
    timestamp: "1 hr ago",
    type: "integration",
  },
];

export const team: TeamMember[] = [
  {
    id: "tm-1",
    name: "Avery Blair",
    role: "RevOps Lead",
    focus: "Pipeline hygiene",
    avatar: "AB",
    score: 92,
    tasks: 18,
    blockers: 1,
    trend: "up",
    trendValue: 2.6,
  },
  {
    id: "tm-2",
    name: "Mira Patel",
    role: "Success Manager",
    focus: "Enterprise onboarding",
    avatar: "MP",
    score: 87,
    tasks: 21,
    blockers: 2,
    trend: "down",
    trendValue: -1.4,
  },
  {
    id: "tm-3",
    name: "Leo Sánchez",
    role: "Support Lead",
    focus: "Escalation playbooks",
    avatar: "LS",
    score: 94,
    tasks: 15,
    blockers: 0,
    trend: "up",
    trendValue: 3.1,
  },
];

export const goals: Goal[] = [
  {
    id: "goal-1",
    title: "Expansion ARR",
    value: 58,
    target: 72,
    unit: "%",
  },
  {
    id: "goal-2",
    title: "Gross margin",
    value: 68,
    target: 75,
    unit: "%",
  },
  {
    id: "goal-3",
    title: "Ticket deflection",
    value: 74,
    target: 80,
    unit: "%",
  },
];
