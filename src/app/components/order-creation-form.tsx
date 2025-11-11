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
import { CardContent, CardFooter } from '@/components/ui/card';
import { useTransition } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { useOrders } from '../context/order-context';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  orderName: z
    .string()
    .min(3, { message: 'Order name must be at least 3 characters.' }),
  customerName: z
    .string()
    .min(2, { message: 'Customer name must be at least 2 characters.' }),
  amount: z.coerce.number().positive({ message: 'Amount must be a positive number.' }),
  address: z.string().min(10, { message: 'Address must be at least 10 characters.' }),
});

export function OrderCreationForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const { addOrder } = useOrders();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      orderName: '',
      customerName: '',
      amount: 0,
      address: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    
    const newOrder = {
      ...values,
      id: `${values.orderName.replace(/\s+/g, '-').toLowerCase()}-${Math.random().toString(36).substring(2, 8)}`,
      createdAt: new Date().toISOString(),
      status: 'placed' as const,
    };
    
    startTransition(() => {
        try {
            addOrder(newOrder);
            toast({
                title: 'Order Created',
                description: `Order ${newOrder.id} has been successfully created.`,
            });
            router.push(`/orders/${newOrder.id}`);
        } catch (error) {
            console.error(error);
            toast({
              title: 'Error',
              description: 'Failed to create order. Please try again.',
              variant: 'destructive',
            });
        }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <FormField
            control={form.control}
            name="orderName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Order Name / Description</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Summer Collection T-Shirts"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="customerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Customer Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Jane Doe" {...field} />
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
                  <Input type="number" step="0.01" placeholder="e.g., 4999.00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Shipping Address</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 123 Main St, Anytown, India 123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Create Order
          </Button>
        </CardFooter>
      </form>
    </Form>
  );
}
