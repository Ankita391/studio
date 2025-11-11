'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';

const CreateOrderSchema = z.object({
  orderName: z.string().min(3, 'Order name must be at least 3 characters.'),
  customerName: z.string().min(2, 'Customer name must be at least 2 characters.'),
  amount: z.string(),
  address: z.string().min(10, 'Address must be at least 10 characters.')
});

export async function createOrderAction(formData: FormData) {
  const validatedFields = CreateOrderSchema.safeParse({
    orderName: formData.get('orderName'),
    customerName: formData.get('customerName'),
    amount: formData.get('amount'),
    address: formData.get('address'),
  });

  if (!validatedFields.success) {
    throw new Error('Invalid form data.');
  }
  
  const { orderName, customerName, amount, address } = validatedFields.data;

  // In a real app, you'd save this to a database and get a real ID.
  const orderId = `${orderName.replace(/\s+/g, '-').toLowerCase()}-${Math.random().toString(36).substring(2, 8)}`;
  
  const params = new URLSearchParams({
    orderName: orderName,
    customerName: customerName,
    amount: amount,
    address: address,
    createdAt: new Date().toISOString(),
  });

  redirect(`/orders/${orderId}?${params.toString()}`);
}
