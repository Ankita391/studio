export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'delivered';

export const ORDER_STATUSES: readonly OrderStatus[] = ['placed', 'paid', 'shipped', 'delivered'];

export type Order = {
  id: string;
  orderName: string;
  customerName: string;
  amount: number;
  address: string;
  createdAt: string;
  status: OrderStatus;
};

export type PaymentDetails = {
    name: string;
    upiId: string;
    amount: number;
};
