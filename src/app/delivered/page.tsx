'use client';
import { useEffect } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { useOrders } from '../context/order-context';

export default function DeliveredPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { orders } = useOrders();

  useEffect(() => {
    if (user === null) {
        router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return null; // Or a loading spinner
  }

  const deliveredOrders = orders.filter(o => o.status === 'delivered');
  
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Delivered Orders</CardTitle>
           <CardDescription>
            {deliveredOrders.length > 0 ? 'A list of all completed orders.' : 'No delivered orders yet.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
         {deliveredOrders.length > 0 ? (
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {deliveredOrders.map((order) => (
                    <TableRow key={order.id}>
                    <TableCell className="font-medium truncate max-w-xs">{order.id}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{format(new Date(order.createdAt), 'PPP')}</TableCell>
                    <TableCell>₹{order.amount.toFixed(2)}</TableCell>
                    <TableCell><Badge className="bg-green-500 text-white capitalize">{order.status}</Badge></TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
             ) : (
                <div className="text-center text-muted-foreground py-12">
                    <p>Once an order is marked as delivered, it will appear here.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
