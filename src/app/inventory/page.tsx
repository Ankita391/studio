'use client';
import { useEffect } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { useOrders } from '../context/order-context';

export default function InventoryPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { orders } = useOrders();

  useEffect(() => {
    if (user === null) {
      router.push('/');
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

  const inventoryOrders = orders.filter(o => o.status !== 'delivered');

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Current Inventory</CardTitle>
          <CardDescription>
            {inventoryOrders.length > 0 ? 'Here are all the active orders.' : 'No active orders found.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {inventoryOrders.length > 0 ? (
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
                {inventoryOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium truncate max-w-xs">{order.id}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>{format(new Date(order.createdAt), 'PPP')}</TableCell>
                      <TableCell>₹{order.amount.toFixed(2)}</TableCell>
                      <TableCell><Badge variant={getStatusVariant(order.status)} className="capitalize">{order.status}</Badge></TableCell>
                      <TableCell className="text-right">
                          <Button asChild variant="ghost" size="icon">
                              <Link href={`/orders/${order.id}`}>
                                  <ArrowRight className="h-4 w-4" />
                              </Link>
                          </Button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center text-muted-foreground py-12">
                <p>When you create a new order, it will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
