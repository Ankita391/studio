import { cn } from '@/lib/utils';
import { PackagePlus, CreditCard, Truck, CheckCircle } from 'lucide-react';
import type { OrderStatus } from '@/lib/types';
import { ORDER_STATUSES } from '@/lib/types';

const statusDetails: Record<OrderStatus, { icon: React.ElementType; label: string }> = {
  placed: { icon: PackagePlus, label: 'Order Placed' },
  paid: { icon: CreditCard, label: 'Payment Confirmed' },
  shipped: { icon: Truck, label: 'In Transit' },
  delivered: { icon: CheckCircle, label: 'Delivered' },
};

export function OrderStatusTracker({ currentStatus }: { currentStatus: OrderStatus }) {
  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);

  return (
    <div className="w-full p-4 bg-card rounded-lg shadow-lg">
      <div className="flex items-start justify-between">
        {ORDER_STATUSES.map((status, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const Icon = statusDetails[status].icon;

          return (
            <div key={status} className="flex-1 flex flex-col sm:flex-row items-center relative group">
              <div className="flex flex-col items-center gap-2 z-10">
                <div
                  className={cn(
                    'flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500',
                    isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                    isCurrent && status !== 'delivered' && 'animate-pulse'
                  )}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <p
                  className={cn(
                    'text-xs sm:text-sm font-medium text-center max-w-[100px] transition-colors duration-500',
                    isActive ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {statusDetails[status].label}
                </p>
              </div>

              {index < ORDER_STATUSES.length - 1 && (
                <div className="h-10 w-px sm:h-1 sm:flex-1 bg-muted relative mt-2 sm:mt-0 sm:top-[-2.75rem]">
                  <div
                    className="absolute top-0 left-0 h-full w-full bg-primary origin-left sm:origin-top transition-transform duration-1000 ease-in-out"
                    style={{
                      transform: index < currentIndex ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
