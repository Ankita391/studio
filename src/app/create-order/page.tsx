'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { OrderCreationForm } from '@/app/components/order-creation-form';
import { useAuth } from '@/app/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CreateOrderPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user === null) {
            router.push('/');
        }
    }, [user, router]);

  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-8">
      <Card className="shadow-2xl w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Create a New Order</CardTitle>
            <CardDescription>
              Fill in the details below to start the process.
            </CardDescription>
          </CardHeader>
          <OrderCreationForm />
        </Card>
    </div>
  );
}
