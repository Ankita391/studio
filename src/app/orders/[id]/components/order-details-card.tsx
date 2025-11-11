import type { Order } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Package, User, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export function OrderDetailsCard({ order }: { order: Order }) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Order Details</CardTitle>
        <CardDescription className="truncate">ID: {order.id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <Package className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground" />
          <div>
            <p className="text-muted-foreground text-xs">Order</p>
            <span className="font-medium">{order.orderName}</span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <User className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground" />
          <div>
            <p className="text-muted-foreground text-xs">Customer</p>
            <span>{order.customerName}</span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Calendar className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground" />
           <div>
            <p className="text-muted-foreground text-xs">Date</p>
            <span>{format(new Date(order.createdAt), "PPP")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
