import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orders } from "@/lib/data/dashboard";
import { classNames, formatCurrency } from "@/lib/formatters";

const statusColor: Record<string, string> = {
  Pending: "bg-amber-400/20 text-amber-200",
  Processing: "bg-sky-400/20 text-sky-200",
  Shipped: "bg-emerald-400/20 text-emerald-200",
  Paid: "bg-indigo-400/20 text-indigo-200",
  Delayed: "bg-rose-400/20 text-rose-200",
};

export function OrdersTable() {
  return (
    <Card>
      <CardHeader className="items-start justify-between">
        <div>
          <CardTitle>Pipeline health</CardTitle>
          <p className="text-xs text-slate-400">Top invoices this sprint</p>
        </div>
        <button className="text-xs font-semibold text-slate-300 hover:text-white">Export CSV</button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.2em] text-slate-500">
              <tr>
                <th className="pb-3">Invoice</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Fulfillment</th>
                <th className="pb-3 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((order) => (
                <tr key={order.id} className="text-slate-300">
                  <td className="py-3 font-semibold text-white">{order.id}</td>
                  <td className="py-3">
                    <p>{order.customer}</p>
                    <p className="text-xs text-slate-500">Due {new Date(order.dueDate).toLocaleDateString()}</p>
                  </td>
                  <td className="py-3">
                    <span className={classNames("rounded-full px-3 py-1 text-xs font-semibold", statusColor[order.status])}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-emerald-400" style={{ width: `${order.fulfillment}%` }} />
                      </div>
                      <span className="text-xs text-slate-400">{order.fulfillment}%</span>
                    </div>
                  </td>
                  <td className="py-3 text-right font-semibold text-white">{formatCurrency(order.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
