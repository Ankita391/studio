'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useTransition } from 'react';
import { Loader2 } from 'lucide-react';
import type { Order } from '@/lib/types';

const paymentSchema = z.object({
  name: z.string().min(2, { message: 'Name is required' }),
  upiId: z
    .string()
    .regex(/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/, {
      message: 'Invalid UPI ID format',
    }),
  amount: z.coerce.number().positive({ message: 'Amount must be positive' }),
});

type PaymentFormProps = {
  order: Order;
  onSubmit: () => void;
};

export function PaymentForm({ order, onSubmit }: PaymentFormProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      name: order.customerName,
      upiId: '',
      amount: order.amount,
    },
  });

  function handleFormSubmit() {
    startTransition(() => {
      // Simulate API call
      return new Promise((resolve) =>
        setTimeout(() => {
          onSubmit();
          resolve(undefined);
        }, 1500)
      );
    });
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Process Payment</h3>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className="space-y-4"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name on Account</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} readOnly />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="upiId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>UPI ID</FormLabel>
                <FormControl>
                  <Input placeholder="yourname@bank" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount (₹)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" {...field} readOnly />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Pay Now
          </Button>
        </form>
      </Form>
    </div>
  );
}
