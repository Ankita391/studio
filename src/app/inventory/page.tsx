'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Order } from '@/lib/types';
import Link from 'next/link';
import { format } from 'date-fns';

const MOCK_ORDERS: Order[] = [
    { id: 't-shirts-ab12cd', orderName: 'Summer Collection T-Shirts', customerName: 'Jane Doe', amount: 199.99, address: '123 Main St, Anytown, USA 12345', createdAt: '2023-10-27T10:00:00.000Z', status: 'paid' },
    { id: 'jeans-ef34gh', orderName: 'Denim Jeans', customerName: 'John Smith', amount: 89.50, address: '456 Oak Ave, Somewhere, USA 67890', createdAt: '2023-10-26T14:30:00.000Z', status: 'placed' },
    { id: 'sneakers-ij56kl', orderName: 'Running Sneakers', customerName: 'Emily White', amount: 120.00, address: '789 Pine Ln, Nowhere, USA 11223', createdAt: '2023-10-25T11:00:00.000Z', status: 'shipped' },
];

export default function InventoryPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user === null) {
      router.push('/');
    } else {
        // In a real app, you would fetch this from your database
        setOrders(MOCK_ORDERS.filter(o => o.status !== 'delivered'));
    }
  }, [user, router]);

  const getStatusVariant = (status: string) => {
    switch (status) {
        case 'placed': return 'destructive';
        case 'paid': return 'secondary';
        case 'shipped': return 'default';
        default: return 'outline';
    }
  };
  
  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Current Inventory</CardTitle>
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
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => {
                const params = new URLSearchParams({
                    orderName: order.orderName,
                    customerName: order.customerName,
                    amount: order.amount.toString(),
                    address: order.address,
                    createdAt: order.createdAt,
                });

                return (
                    <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{format(new Date(order.createdAt), 'PPP')}</TableCell>
                    <TableCell>${order.amount.toFixed(2)}</TableCell>
                    <TableCell><Badge variant={getStatusVariant(order.status)} className="capitalize">{order.status}</Badge></TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="icon">
                            <Link href={`/orders/${order.id}?${params.toString()}`}>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                    </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
