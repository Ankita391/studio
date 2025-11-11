import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { OrderCreationForm } from '@/app/components/order-creation-form';
import Image from 'next/image';
import placeholderImagesData from '@/lib/placeholder-images.json';

export default function Home() {
  const heroImage = placeholderImagesData.placeholderImages[0];

  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-8">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
            Streamline Your Order Lifecycle
          </h1>
          <p className="text-lg text-foreground/80 md:text-xl">
            From creation to fulfillment, OrderFlow provides a seamless,
            real-time solution to manage your entire order process with
            professionalism and trust.
          </p>
          {heroImage && (
            <div className="rounded-lg overflow-hidden shadow-2xl aspect-video">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Create a New Order</CardTitle>
            <CardDescription>
              Fill in the details below to start the process.
            </CardDescription>
          </CardHeader>
          <OrderCreationForm />
        </Card>
      </div>
    </div>
  );
}
