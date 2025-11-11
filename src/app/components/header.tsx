'use client';

import Link from 'next/link';
import { Package, PackageCheck, LogOut, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/context/auth-context';
import { AuthModal } from './auth-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Logo } from './logo';

export function Header() {
  const { user, logout } = useAuth();

  const getInitials = (email: string) => {
    const parts = email.split('@');
    return parts[0][0].toUpperCase();
  }

  return (
    <header className="bg-card/80 backdrop-blur-lg text-card-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">OrderFlow</span>
        </Link>
        
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Home
            </Link>
          </Button>
          {user ? (
            <>
              <Button variant="ghost" asChild>
                <Link href="/create-order">
                  <Package className="mr-2 h-4 w-4" />
                  Create Order
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/inventory">
                  <Package className="mr-2 h-4 w-4" />
                  Inventory
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/delivered">
                  <PackageCheck className="mr-2 h-4 w-4" />
                  Delivered
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback>{user.email ? getInitials(user.email) : 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-xs leading-none text-muted-foreground">
                        Logged in as
                      </p>
                       <p className="text-sm font-medium leading-none truncate">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <AuthModal />
          )}
        </nav>
      </div>
    </header>
  );
}
