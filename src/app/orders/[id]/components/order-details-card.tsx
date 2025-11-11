import type { Order } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Package, User, Calendar, MapPin, IndianRupee } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function OrderDetailsCard({ order }: { order: Order & {status: string} }) {
    const statusVariant = {
        placed: 'default',
        paid: 'secondary',
        shipped: 'default',
        delivered: 'default',
    }[order.status] || 'default';

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Order Details</CardTitle>
                <CardDescription className="truncate max-w-[200px]">ID: {order.id}</CardDescription>
            </div>
            <Badge variant={statusVariant === 'default' ? 'default' : 'secondary'} className={cn(
                "capitalize",
                {'bg-green-500 text-white': order.status === 'delivered'}
                )}>
                {order.status}
            </Badge>
        </div>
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
          <IndianRupee className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground" />
          <div>
            <p className="text-muted-foreground text-xs">Amount</p>
            <span>₹{order.amount.toFixed(2)}</span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground" />
          <div>
            <p className="text-muted-foreground text-xs">Shipping Address</p>
            <span>{order.address}</span>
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
