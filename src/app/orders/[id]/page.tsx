'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import type { OrderStatus } from '@/lib/types';
import { OrderDetailsCard } from './components/order-details-card';
import { PaymentForm } from './components/payment-form';
import { OrderStatusTracker } from './components/order-status-tracker';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Package, Truck, Info } from 'lucide-react';
import { useOrders } from '@/app/context/order-context';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function OrderPage() {
  const params = useParams();
  const { toast } = useToast();
  const { orders, updateOrderStatus } = useOrders();
  const id = params.id as string;

  const order = orders.find(o => o.id === id);

  const [status, setStatus] = useState<OrderStatus>(order?.status || 'placed');

  useEffect(() => {
    if (order) {
      setStatus(order.status);
    }
  }, [order]);


  const handlePaymentSuccess = () => {
    updateOrderStatus(id, 'paid');
    toast({
        title: "Payment Successful",
        description: "Your order is now being processed.",
      });
  };

  useEffect(() => {
    // This effect simulates the order lifecycle progression
    if (status === 'paid') {
      const shipTimeout = setTimeout(() => updateOrderStatus(id, 'shipped'), 2500);
      return () => clearTimeout(shipTimeout);
    }
    if (status === 'shipped') {
      const deliverTimeout = setTimeout(() => updateOrderStatus(id, 'delivered'), 5000);
      return () => clearTimeout(deliverTimeout);
    }
  }, [status, id, updateOrderStatus]);

  if (!order) {
    return (
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 text-center">
            <Card className="max-w-md mx-auto p-8">
                <Info className="h-16 w-16 text-destructive mx-auto" />
                <h2 className="mt-4 text-2xl font-bold">Order Not Found</h2>
                <p className="mt-2 text-muted-foreground">
                    The order you are looking for does not exist. It may have been removed or the ID is incorrect.
                </p>
                <Button asChild className="mt-6">
                    <Link href="/inventory">Back to Inventory</Link>
                </Button>
            </Card>
        </div>
    )
  }

  const renderStatusContent = () => {
    switch (status) {
      case 'placed':
        return <PaymentForm order={order} onSubmit={handlePaymentSuccess} />;
      case 'paid':
        return (
          <div className="text-center p-8 flex flex-col items-center gap-4">
            <Package className="h-16 w-16 text-primary" />
            <h3 className="text-xl font-semibold">Inventory Reserved</h3>
            <p className="text-muted-foreground">We are preparing your order for shipment.</p>
          </div>
        );
      case 'shipped':
        return (
          <div className="text-center p-8 flex flex-col items-center gap-4">
            <Truck className="h-16 w-16 text-primary" />
            <h3 className="text-xl font-semibold">Order In Transit</h3>
            <p className="text-muted-foreground">Your package is on its way!</p>
          </div>
        );
      case 'delivered':
        return (
          <div className="text-center p-8 flex flex-col items-center gap-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
            <h3 className="text-2xl font-bold">Order Delivered!</h3>
            <p className="text-muted-foreground">Thank you for your purchase.</p>
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <OrderStatusTracker currentStatus={status} />
          <Card className="overflow-hidden">
            {renderStatusContent()}
          </Card>
        </div>
        <div className="lg:col-span-1">
          <OrderDetailsCard order={{...order, status}} />
        </div>
      </div>
    </div>
  );
}
