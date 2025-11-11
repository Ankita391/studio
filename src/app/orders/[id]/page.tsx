'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, useMemo } from 'react';
import type { Order, OrderStatus } from '@/lib/types';
import { OrderDetailsCard } from './components/order-details-card';
import { PaymentForm } from './components/payment-form';
import { OrderStatusTracker } from './components/order-status-tracker';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Package, Truck } from 'lucide-react';

export default function OrderPage({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const order: Order = useMemo(() => ({
    id: params.id,
    orderName: searchParams.get('orderName') || 'N/A',
    customerName: searchParams.get('customerName') || 'N/A',
    createdAt: searchParams.get('createdAt') || new Date().toISOString(),
    amount: parseFloat(searchParams.get('amount') || '0'),
    address: searchParams.get('address') || 'N/A',
    status: 'placed', // Initial status
  }), [params.id, searchParams]);

  const [status, setStatus] = useState<OrderStatus>(order.status);

  const handlePaymentSuccess = () => {
    setStatus('paid');
    toast({
        title: "Payment Successful",
        description: "Your order is now being processed.",
      });
  };

  useEffect(() => {
    if (status === 'paid') {
      const shipTimeout = setTimeout(() => setStatus('shipped'), 2500);
      return () => clearTimeout(shipTimeout);
    }
    if (status === 'shipped') {
      const deliverTimeout = setTimeout(() => setStatus('delivered'), 5000);
      return () => clearTimeout(deliverTimeout);
    }
  }, [status]);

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
