'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from './login-form';
import { SignupForm } from './signup-form';

export function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={() => { setActiveTab('login'); setIsOpen(true); }}>Login</Button>
        <Button onClick={() => { setActiveTab('signup'); setIsOpen(true); }}>Sign Up</Button>
      </div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="glass-morphism">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-transparent">
              <TabsTrigger value="login" className="data-[state=active]:bg-white/20 data-[state=active]:text-white">Login</TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-white/20 data-[state=active]:text-white">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
                <DialogHeader className="mb-4">
                    <DialogTitle>Welcome Back</DialogTitle>
                    <DialogDescription>Enter your credentials to access your account.</DialogDescription>
                </DialogHeader>
                <LoginForm onLoginSuccess={() => setIsOpen(false)}/>
            </TabsContent>
            <TabsContent value="signup">
                <DialogHeader className="mb-4">
                    <DialogTitle>Create an Account</DialogTitle>
                    <DialogDescription>Fill in the details to join OrderFlow.</DialogDescription>
                </DialogHeader>
                <SignupForm onSignupSuccess={() => setIsOpen(false)}/>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
}
