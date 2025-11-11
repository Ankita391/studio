import Link from 'next/link';
import { Workflow } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card/80 backdrop-blur-lg text-card-foreground shadow-inner mt-auto">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} OrderFlow. All rights reserved.</p>
        </div>
        <nav className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
