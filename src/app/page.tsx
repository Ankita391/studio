import Image from 'next/image';
import placeholderImagesData from '@/lib/placeholder-images.json';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
          <div className="flex gap-4">
            <Button asChild size="lg">
              <Link href="/create-order">Create an Order</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/inventory">View Inventory</Link>
            </Button>
          </div>
        </div>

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
    </div>
  );
}
