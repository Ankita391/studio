'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Order, OrderStatus } from '@/lib/types';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const MOCK_ORDERS: Order[] = [
    { id: 't-shirts-ab12cd', orderName: 'Summer Collection T-Shirts', customerName: 'Jane Doe', amount: 1999.99, address: '123 Main St, Anytown, USA 12345', createdAt: '2023-10-27T10:00:00.000Z', status: 'paid' },
    { id: 'jeans-ef34gh', orderName: 'Denim Jeans', customerName: 'John Smith', amount: 8950.50, address: '456 Oak Ave, Somewhere, USA 67890', createdAt: '2023-10-26T14:30:00.000Z', status: 'placed' },
    { id: 'sneakers-ij56kl', orderName: 'Running Sneakers', customerName: 'Emily White', amount: 12000.00, address: '789 Pine Ln, Nowhere, USA 11223', createdAt: '2023-10-25T11:00:00.000Z', status: 'shipped' },
    { id: 'jacket-mn78op', orderName: 'Leather Jacket', customerName: 'Chris Green', amount: 35000.00, address: '321 Elm St, Yourtown, USA 44556', createdAt: '2023-10-20T09:00:00.000Z', status: 'delivered' },
    { id: 'watch-qr90st', orderName: 'Chronograph Watch', customerName: 'Patricia Blue', amount: 55000.00, address: '654 Maple Rd, Mytown, USA 77889', createdAt: '2023-10-18T18:00:00.000Z', status: 'delivered' },
];

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const addOrder = useCallback((order: Order) => {
    setOrders(prevOrders => [order, ...prevOrders]);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  }, []);

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
