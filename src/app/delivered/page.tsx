'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Order } from '@/lib/types';
import { format } from 'date-fns';

const MOCK_DELIVERED_ORDERS: Order[] = [
    { id: 'jacket-mn78op', orderName: 'Leather Jacket', customerName: 'Chris Green', amount: 350.00, address: '321 Elm St, Yourtown, USA 44556', createdAt: '2023-10-20T09:00:00.000Z', status: 'delivered' },
    { id: 'watch-qr90st', orderName: 'Chronograph Watch', customerName: 'Patricia Blue', amount: 550.00, address: '654 Maple Rd, Mytown, USA 77889', createdAt: '2023-10-18T18:00:00.000Z', status: 'delivered' },
];

export default function DeliveredPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // In a real app, you would fetch this from your database
    if (user) {
        setOrders(MOCK_DELIVERED_ORDERS);
    } else {
        router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return null; // Or a loading spinner
  }
  
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Delivered Orders</CardTitle>
        </CardHeader>
        <CardContent>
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
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{format(new Date(order.createdAt), 'PPP')}</TableCell>
                  <TableCell>${order.amount.toFixed(2)}</TableCell>
                  <TableCell><Badge className="bg-green-500 text-white capitalize">{order.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
