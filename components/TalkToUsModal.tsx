'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TalkToUsModalProps {
  children?: React.ReactNode;
  triggerClassName?: string;
}

export function TalkToUsModal({ children, triggerClassName }: TalkToUsModalProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const supportEmail = process.env.NEXT_PUBLIC_EMAIL || 'info@techversoft.com';

  const handleChange = (field: 'name' | 'email' | 'message') => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New inquiry from ${form.name || 'visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    const mailto = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    setForm({ name: '', email: '', message: '' });
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
      alert(`Copy failed. Email: ${supportEmail}`);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        setOpen(val);
        if (!val) {
          setSubmitted(false);
          setCopied(false);
        }
      }}
    >
      <DialogTrigger asChild>
        {children || (
          <Button className={triggerClassName}>
            Talk to Us
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px] w-[95vw] bg-white border-none text-slate-900 p-0 overflow-hidden rounded-[1.5rem] md:rounded-[2rem] shadow-2xl">
        <div className="relative p-6 md:p-8">
          {/* Subtle Decorative background accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00A9B0] opacity-5 filter blur-[60px] -translate-y-1/2 translate-x-1/2" />
          
          <DialogHeader className="relative z-10 mb-4 md:mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#00A9B0]/10 rounded-xl flex items-center justify-center border border-[#00A9B0]/20">
                <MessageSquare className="text-[#00A9B0] w-5 h-5" />
              </div>
              <DialogTitle className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                Talk to <span className="text-[#00A9B0]">Us</span>
              </DialogTitle>
            </div>
            <DialogDescription className="text-slate-500 text-sm md:text-base">
              Briefly tell us about your project and we'll be in touch.
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Name</label>
              <Input 
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange('name')}
                required
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
              <Input 
                type="email" 
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange('email')}
                required
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Message</label>
              <Textarea 
                placeholder="Type your message here..." 
                value={form.message}
                onChange={handleChange('message')}
                required
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 min-h-[80px] rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all resize-none"
              />
            </div>

            <Button
              type="submit"
              className={cn(
                'w-full bg-[#00A9B0] hover:bg-[#008f99] text-white h-12 rounded-xl font-bold text-base shadow-lg shadow-[#00A9B0]/20 transition-all flex items-center justify-center gap-2 group active:scale-95 mt-2'
              )}
            >
              Send Message
              <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>

          {submitted && (
            <div className="relative z-10 mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-2">
              <p className="font-semibold text-slate-900">If your email app didn’t open:</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={handleCopyEmail}>
                  {copied ? 'Copied!' : 'Copy our email'}
                </Button>
                <Button variant="secondary" size="sm" asChild>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
                      supportEmail,
                    )}&su=${encodeURIComponent('Inquiry from website')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Gmail Compose
                  </a>
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                Email: <span className="font-mono">{supportEmail}</span>
              </p>
            </div>
          )}

          <p className="relative z-10 text-center text-slate-400 text-[10px] mt-3">
            Safe & Secure. View our <span className="text-slate-600 cursor-pointer hover:text-[#00A9B0] underline">Privacy Policy</span>.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
