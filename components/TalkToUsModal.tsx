'use client';

import React from 'react';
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

interface TalkToUsModalProps {
  children?: React.ReactNode;
  triggerClassName?: string;
}

export function TalkToUsModal({ children, triggerClassName }: TalkToUsModalProps) {
  return (
    <Dialog>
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

          <form className="space-y-4 relative z-10">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Name</label>
              <Input 
                placeholder="Enter your name" 
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Message</label>
              <Textarea 
                placeholder="Type your message here..." 
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 min-h-[80px] rounded-xl focus:ring-[#00A9B0] focus:border-[#00A9B0] transition-all resize-none"
              />
            </div>

            <Button className="w-full bg-[#00A9B0] hover:bg-[#008f99] text-white h-12 rounded-xl font-bold text-base shadow-lg shadow-[#00A9B0]/20 transition-all flex items-center justify-center gap-2 group active:scale-95 mt-2">
              Send Message
              <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>
          
          <p className="text-center text-slate-400 text-[10px] mt-6 relative z-10">
            Safe & Secure. View our <span className="text-slate-600 cursor-pointer hover:text-[#00A9B0] underline">Privacy Policy</span>.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
