import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.tsx';
import { Button } from '../components/ui/button.tsx';
import { Input } from '../components/ui/input.tsx';
import { Label } from '../components/ui/label.tsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.tsx';
import { useAuth } from '../store/useAuth.ts';
import { apiFetch } from '../lib/api.ts';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2),
});

export default function AuthPage() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' }
  });

  const onLogin = async (data: any) => {
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data)
      });
      setUser(res.user);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const onRegister = async (data: any) => {
    try {
      const res = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data)
      });
      setUser(res.user);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto py-24 px-4 flex items-center justify-center">
        <div className="w-full max-w-md bg-slate-50 border border-slate-100 p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">Member Access</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Join the T-Shells Collective</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-100 rounded-none h-12 p-1">
              <TabsTrigger value="login" className="rounded-none font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-blue-600 shadow-none h-full transition-all">SIGN IN</TabsTrigger>
              <TabsTrigger value="register" className="rounded-none font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-blue-600 shadow-none h-full transition-all">CREATE</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="mt-10">
              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</Label>
                  <Input {...loginForm.register('email')} className="rounded-none border-slate-200 bg-white h-12 focus-visible:ring-blue-600 font-medium" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Password</Label>
                  <Input type="password" {...loginForm.register('password')} className="rounded-none border-slate-200 bg-white h-12 focus-visible:ring-blue-600 font-medium" />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white h-14 rounded-none font-black tracking-widest text-xs transition-all shadow-lg shadow-blue-600/20">
                  AUTHENTICATE
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register" className="mt-10">
              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</Label>
                  <Input {...registerForm.register('name')} className="rounded-none border-slate-200 bg-white h-12 focus-visible:ring-blue-600 font-medium" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</Label>
                  <Input {...registerForm.register('email')} className="rounded-none border-slate-200 bg-white h-12 focus-visible:ring-blue-600 font-medium" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Password</Label>
                  <Input type="password" {...registerForm.register('password')} className="rounded-none border-slate-200 bg-white h-12 focus-visible:ring-blue-600 font-medium" />
                </div>
                <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white h-14 rounded-none font-black tracking-widest text-xs transition-all shadow-lg shadow-slate-900/20">
                  CREATE ACCOUNT
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}
