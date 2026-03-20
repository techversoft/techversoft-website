'use client';

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { services } from '@/constants/services';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1A30]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#09162A] text-white">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00A9B0]/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center text-[#00A9B0] hover:text-white transition-colors mb-8 font-bold"
          >
            <ArrowLeft className="mr-2" size={20} /> Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-[#00A9B0]/20 text-[#00A9B0] text-xs font-black uppercase tracking-widest mb-6">
                Premium Solutions
              </motion.div>
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black mb-8 leading-none tracking-tighter">
                {service.title}
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-slate-300 leading-relaxed mb-10">
                {service.inDepthDescription}
              </motion.p>
              <motion.div variants={itemVariants} className="flex gap-4">
                <Button size="lg" className="h-14 px-8 bg-[#00A9B0] hover:bg-[#008f99] text-white rounded-xl font-bold" asChild>
                  <Link href="/contact">Start Project <ArrowRight className="ml-2" size={20} /></Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/5">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#00A9B0] p-8 rounded-3xl shadow-xl hidden md:block">
                <div className="text-4xl font-black text-white mb-1">{service.metrics[0].value}</div>
                <div className="text-xs font-bold text-white/80 uppercase tracking-widest">{service.metrics[0].label}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-4xl font-black mb-12 tracking-tight uppercase">Core Capabilities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.keyFeatures.map((feature, idx) => (
                  <Card key={idx} className="bg-slate-50 border-none rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100">
                    <div className="w-12 h-12 bg-[#00A9B0]/10 rounded-xl flex items-center justify-center mb-4">
                      <Zap size={24} className="text-[#00A9B0]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature}</h3>
                  </Card>
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-black mb-12 tracking-tight uppercase">Key Benefits</h2>
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="mt-1 shrink-0 bg-[#0B1A30] p-2 rounded-lg">
                    <CheckCircle2 className="text-[#00A9B0]" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{benefit.title}</h4>
                    <p className="text-slate-500">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology - Vertical Timeline */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight uppercase">How We Work</h2>
            <p className="text-xl text-slate-500 font-medium">Our battle-tested roadmap from concept to deployment.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-[39px] top-0 bottom-0 w-1 bg-gradient-to-b from-[#00A9B0] via-[#0B1A30] to-transparent hidden md:block" />
            <div className="space-y-12">
              {service.methodology.map((m, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  key={idx}
                  className="relative md:pl-24"
                >
                  <div className="absolute left-0 top-0 w-20 h-20 bg-white border-4 border-slate-50 rounded-2xl flex items-center justify-center text-2xl font-black text-[#00A9B0] shadow-lg z-10 hidden md:flex">
                    0{idx + 1}
                  </div>
                  <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#00A9B0] mb-4">Phase 0{idx + 1}</div>
                    <h3 className="text-3xl font-black mb-4 tracking-tight">{m.step}</h3>
                    <p className="text-lg text-slate-500 leading-relaxed font-medium">{m.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1A30] rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00A9B0]/10 blur-3xl rounded-full" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              {service.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="text-5xl md:text-6xl font-black text-[#00A9B0] mb-4">{metric.value}</div>
                  <div className="text-xs font-black uppercase tracking-widest text-slate-400">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-[#0B1A30] text-[10px] font-black uppercase tracking-widest mb-6">
              Got Questions?
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight uppercase">Service FAQs</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border rounded-2xl px-6 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="text-left font-bold text-lg py-6 hover:no-underline hover:text-[#00A9B0]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 text-lg leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#00A9B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter uppercase">
            Ready to deploy <br /> this solution?
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto font-medium">
            Contact us today for a technical briefing and discover how we can tailor this service to your business goals.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="h-16 px-12 bg-white text-[#0B1A30] hover:bg-slate-100 rounded-2xl text-xl font-black" asChild>
              <Link href="/contact">Initiate Cycle <ArrowRight className="ml-3" size={24} /></Link>
            </Button>
            <Button variant="outline" size="lg" className="h-16 px-12 bg-white text-[#0B1A30] hover:bg-slate-100 rounded-2xl text-xl font-black" asChild>
              <Link href="/services">Other Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
