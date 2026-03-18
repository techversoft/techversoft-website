'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TrendingUp, Target, Code, Smartphone, Brain, Search, Palette, Rocket, CheckCircle2, ArrowRight, X, ChevronRight, Zap, BarChart3, Shield, Activity, Cpu, Layers } from 'lucide-react';

interface Service {
  slug: string;
  icon: any;
  title: string;
  description: string;
  popupDescription: string;
  keyFeatures: string[];
  methodology: string[];
  metrics: { label: string; value: string }[];
  deliverables: string[];
  technologies: string[];
  image: string;
}

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      slug: 'mobile-app-development',
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and Cross-Platform engineering for iOS and Android.',
      popupDescription: 'We deliver flagship mobile experiences by leveraging modern frameworks. Our focus is on high-performance execution, memory-efficient code, and intuitive user flows that represent your brand at the highest level.',
      keyFeatures: [
        'React Native & Swift Expertise',
        'Secure End-to-End Encryption',
        'Offline-First Data Architecture',
        'Optimized App Store Presence'
      ],
      methodology: [
        'UX Blueprinting: Mapping intuitive user journeys and edge cases.',
        'Core Engineering: Building scalable Kotlin/Swift or RN bridges.',
        'Quality Assurance: Multi-device testing with Firebase Crashlytics.',
        'Deployment: Managing Play Store & App Store Connect pipelines.'
      ],
      metrics: [
        { label: 'Avg Store Rating', value: '4.9/5' },
        { label: 'App Load Time', value: '< 1s' },
        { label: 'Memory Retention', value: '94%' },
        { label: 'Daily Active Lift', value: '+45%' }
      ],
      deliverables: ['Production-Ready IPAs/APKs', 'UI/UX Source Files', 'API Documentation', 'Post-Launch Support Plan'],
      technologies: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'Gradle'],
      image: '/images/services/mobile_dev.png'
    },
    {
      slug: 'web-app-development',
      icon: Code,
      title: 'Web App Development',
      description: 'Next-gen web applications built for scale and speed.',
      popupDescription: 'We build enterprise-grade web platforms using modern Next.js 14 architectures. From server-side rendering to edge middleware, we ensure your web presence is technically superior and ready for global traffic.',
      keyFeatures: [
        'Next.js 14 App Router Focus',
        'Full-Stack TypeScript Efficiency',
        'Advanced Edge Middleware',
        'Complex 3rd Party Integrations'
      ],
      methodology: [
        'Arch Design: Designing scalable Schemas with Prisma/PostgreSQL.',
        'Sprint Dev: Bi-weekly cycles for rapid, stable builds.',
        'Performance Ops: Hard-optimizing Core Web Vitals (LCP/FID).',
        'Infrastructure: Automated Vercel/AWS deployment pipelines.'
      ],
      metrics: [
        { label: 'Lighthouse Performance', value: '98/100' },
        { label: 'Global Latency', value: '< 200ms' },
        { label: 'Conversion Lift', value: '+60%' },
        { label: 'Uptime Reliability', value: '99.9%' }
      ],
      deliverables: ['Full Source Access', 'CI/CD Pipeline Setup', 'System Architecture Docs', 'QA Test Suite'],
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'AWS', 'Tailwind'],
      image: '/images/services/web_dev.png'
    },
    {
      slug: 'ai-machine-learning',
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Intelligent automation to future-proof your business.',
      popupDescription: 'We integrate custom Large Language Models and Retrieval Augmented Generation (RAG) into your enterprise workflows. We turn unstructured data into competitive business intelligence.',
      keyFeatures: [
        'Custom RAG LLM Pipelines',
        'Business Process Automation',
        'Fine-Tuning Domain Models',
        'Vector Database Expertise'
      ],
      methodology: [
        'Data Audit: Analyzing and cleaning your organizational datasets.',
        'Model Selection: Choosing the optimal LLM (OpenAI/Anthropic).',
        'Engineering: Building robust Python/LangChain integration layers.',
        'Safety: Implementing strict AI guardrails and hallucinations checks.'
      ],
      metrics: [
        { label: 'Model Precision', value: '96.5%' },
        { label: 'Manual Time Saved', value: '40hr/Wk' },
        { label: 'Inference Speed', value: '350ms' },
        { label: 'Dataset Accuracy', value: '99%' }
      ],
      deliverables: ['Custom AI Strategy', 'Trained Model Endpoints', 'RAG Infrastructure', 'Deployment Logs'],
      technologies: ['OpenAI', 'Python', 'LangChain', 'Pinecone', 'PyTorch'],
      image: '/images/services/ai_solutions.png'
    },
    {
      slug: 'digital-marketing',
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Data-led growth strategies for high-ROI performance.',
      popupDescription: 'We use a performance-first approach to marketing. By combining deep analytics with high-converting creative, we ensure your marketing spend delivers measurable business growth.',
      keyFeatures: [
        'Full-Funnel ROAS Scaling',
        'Omni-Channel Attribution',
        'Creative Alpha Ad Sprints',
        'Strategic CRO Optimization'
      ],
      methodology: [
        'Funnel Analysis: Identifying performance leaks in the user journey.',
        'Campaign Launch: Precision targeting across Meta, Google, and TikTok.',
        'Optimization: Daily data-driven tweaks to ad copy and budget.',
        'Reporting: Full executive dashboards with clear attribution.'
      ],
      metrics: [
        { label: 'Avg Client ROAS', value: '4.8x' },
        { label: 'CPL Reduction', value: '-35%' },
        { label: 'Click-Thru Rate', value: '3.8%' },
        { label: 'Annual Revenue Lift', value: '+120%' }
      ],
      deliverables: ['Monthly Performance Audit', 'Full Ad Suite', 'Attribution Setup', 'Competitor Insights'],
      technologies: ['Google Ads', 'Meta Manager', 'TikTok Ads', 'HubSpot'],
      image: '/images/services/hero_it_office.png'
    },
    {
      slug: 'enterprise-seo',
      icon: Search,
      title: 'Enterprise SEO',
      description: 'Dominating organic search through technical authority.',
      popupDescription: 'SEO is about technical site architecture and semantic dominance. We position your brand as the definitive authority in your niche, driving sustainable organic traffic.',
      keyFeatures: [
        'Semantic Content Clusters',
        'Technical Site Hygiene Audit',
        'Premium Backlink Outreach',
        'LSI Keyword Strategy'
      ],
      methodology: [
        'Tech Remediation: Fixing sitemaps, canonicals, and speed issues.',
        'Content Engine: Producing high-intent, topically relevant pages.',
        'Authority Building: Gaining high-DR links from industry leaders.',
        'Monitoring: Real-time tracking of SERP position movements.'
      ],
      metrics: [
        { label: 'Organic Growth', value: '+210%' },
        { label: 'Top 3 Keywords', value: '45+' },
        { label: 'Domain Rating', value: '+28' },
        { label: 'Search Visibility', value: '94%' }
      ],
      deliverables: ['SEO Growth Roadmap', 'Link Portfolio', 'Audit Logs', 'Keyword Rankings'],
      technologies: ['Ahrefs', 'Search Console', 'Screaming Frog', 'SurferSEO'],
      image: '/images/services/web_dev.png'
    },
    {
      slug: 'devops-cloud-infrastructure',
      icon: Rocket,
      title: 'DevOps & Cloud',
      description: 'Scalable infrastructure for global performance.',
      popupDescription: 'We build the resilient backbone of your business. Our DevOps team ensures your systems are secure, automated, and ready to scale with real-time user growth.',
      keyFeatures: [
        'Infrastructure as Code (IaC)',
        'Zero-Downtime CD/CD',
        'Serverless Scalability',
        'IAM & Cloud Security'
      ],
      methodology: [
        'Architecture: Mapping multi-region AWS/Azure resilience.',
        'Automation: Provisioning with Terraform and CloudFormation.',
        'Pipeline: Automated Jenkins/GitHub Actions workflow setup.',
        'Monitoring: 24/7 SIEM/SOC infrastructure for threat detection.'
      ],
      metrics: [
        { label: 'Availability', value: '99.99%' },
        { label: 'Cloud Savings', value: '25%' },
        { label: 'Deployment Speed', value: '12x/D' },
        { label: 'Incident MTTR', value: '< 8m' }
      ],
      deliverables: ['IaC Scripts', 'Security Audit Report', 'Migration Plan', 'Monitoring Setup'],
      technologies: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Ansible'],
      image: '/images/services/ai_solutions.png'
    },
  ];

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
    <div className="min-h-screen bg-white text-[#0B1A30] font-inter selection:bg-[#00A9B0]/20 selection:text-[#00A9B0]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00A9B0]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={containerVariants} className="text-left">
              <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-[#0B1A30] text-white text-[10px] font-black uppercase tracking-widest mb-8">
                <span className="w-2 h-2 rounded-full bg-[#00A9B0] mr-3 animate-pulse" />
                Next-Gen IT Hub
              </motion.div>
              <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-[#0B1A30] leading-[0.9]">
                Precision <br />
                <span className="text-[#00A9B0]">Engineering.</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-xl mb-12">
                We bridge the gap between complex engineering and human-centric design.
              </motion.p>
              <motion.div variants={itemVariants} className="flex flex-wrap gap-6 items-center">
                <Button size="lg" className="h-16 px-10 bg-[#0B1A30] hover:bg-[#152e50] text-white rounded-2xl text-lg font-black shadow-2xl transition-all" asChild>
                  <Link href="/contact">Build With Us <ArrowRight className="ml-3 w-5 h-5" /></Link>
                </Button>
                <div className="flex items-center space-x-4 pl-6 border-l-2 border-slate-100">
                  <div className="flex -space-x-4">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="relative w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                        <Image src="/images/services/avatars.png" alt="Trusted" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-black text-[#0B1A30]">Elite Engineering</div>
                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Global Clients</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2 }}>
              <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border border-slate-50">
                <Image src="/images/services/hero_it_office.png" alt="Service Hub" width={800} height={700} className="w-full h-auto object-cover" priority />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual-First Services Grid */}
      <section className="pt-12 pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-12 text-center lg:text-left">
            <div className="max-w-3xl">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="text-[#00A9B0] font-black uppercase tracking-[0.5em] text-xs mb-6 px-1">
                Service Matrix
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black text-[#0B1A30] leading-none tracking-tighter uppercase relative">
                Tactical <br />
                <span className="text-slate-400 opacity-60">Capabilities.</span>
              </motion.h2>
            </div>
            <p className="text-lg text-slate-500 max-w-sm font-bold opacity-60 leading-tight">
              "We don't just build solutions; we engineer competitive advantages."
            </p>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants} whileHover={{ y: -10 }} className="group relative">
                <Link href={`/services/${service.slug}`} className="block h-full">
                  <Card className="h-full bg-white border border-slate-100 rounded-[3rem] overflow-hidden transition-all duration-500 cursor-pointer hover:border-[#00A9B0]/40 hover:shadow-2xl flex flex-col">
                    {/* Visual Header */}
                    <div className="relative h-64 w-full bg-white overflow-hidden p-6">
                      <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-lg border border-slate-50 transition-all duration-700 group-hover:scale-105 group-hover:shadow-[0_20px_40px_rgba(0,169,176,0.1)]">
                         <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                         <div className="absolute inset-0 bg-[#0B1A30]/5 group-hover:bg-[#00A9B0]/5 transition-colors" />
                      </div>
                      {/* Small Icon Badge */}
                      <div className="absolute top-10 right-10 w-12 h-12 rounded-xl bg-[#0B1A30] text-white flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:bg-[#00A9B0] group-hover:scale-110 group-hover:rotate-[15deg] z-10">
                        <service.icon size={24} strokeWidth={2} />
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-10 flex flex-col flex-grow">
                      <h3 className="text-2xl font-black mb-6 text-[#0B1A30] group-hover:text-[#00A9B0] transition-colors tracking-tight uppercase">
                        {service.title}
                      </h3>
                      
                      <div className="space-y-4 mb-10">
                        {service.keyFeatures.map((feature, i) => (
                          <div key={i} className="flex items-center text-xs font-bold text-slate-500 group-hover:text-[#0B1A30] transition-colors">
                            <CheckCircle2 className="w-4 h-4 text-[#00A9B0] mr-3 shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-black text-[#0B1A30] uppercase tracking-widest group-hover:text-[#00A9B0] transition-colors">
                          View In-Depth <ArrowRight className="inline ml-2 w-3 h-3 group-hover:translate-x-2 transition-transform" />
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#00A9B0]" />
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modal / Popup */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedService(null)} className="absolute inset-0 bg-[#0B1A30]/95 backdrop-blur-2xl" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 50 }} className="relative w-full max-w-6xl bg-white rounded-[4rem] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row shadow-[#0B1A30]/20">
              <button onClick={() => setSelectedService(null)} className="absolute top-10 right-10 p-4 rounded-full bg-slate-50 text-[#0B1A30] hover:bg-[#00A9B0] hover:text-white transition-all z-20 shadow-xl"><X size={28} /></button>

              <div className="w-full md:w-[45%] p-16 bg-[#0B1A30] text-white flex flex-col">
                <div className="w-20 h-20 rounded-[1.5rem] bg-[#00A9B0] text-white flex items-center justify-center mb-10 shadow-2xl rotate-6">
                  <selectedService.icon size={40} />
                </div>
                <h2 className="text-6xl font-black mb-8 leading-[0.85] tracking-tighter uppercase">{selectedService.title}</h2>
                <div className="space-y-12">
                  <div>
                    <h4 className="flex items-center text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-[#00A9B0]">Technical Methodology</h4>
                    <div className="space-y-8">
                      {selectedService.methodology.map((step, i) => (
                        <div key={i} className="flex gap-5">
                          <span className="w-8 h-8 rounded-full border-2 border-[#00A9B0] text-[10px] font-black flex items-center justify-center shrink-0 text-[#00A9B0]">0{i+1}</span>
                          <p className="text-sm font-bold text-slate-200 leading-snug">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {selectedService.technologies.map((tech, i) => (
                    <span key={i} className="px-5 py-2 rounded-xl bg-white/10 border border-white/10 text-[10px] font-black text-slate-300 uppercase tracking-widest">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-[55%] p-16 bg-white flex flex-col overflow-y-auto">
                <h4 className="flex items-center text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-[#0B1A30]"><BarChart3 className="w-5 h-5 mr-4" /> Hard Core Performance Analytics</h4>
                <div className="grid grid-cols-2 gap-8 mb-16">
                  {selectedService.metrics.map((stat, i) => (
                    <div key={i} className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col space-y-3 hover:border-[#00A9B0] transition-all group">
                      <span className="text-5xl font-black text-[#0B1A30] group-hover:text-[#00A9B0] transition-colors tracking-tighter">{stat.value}</span>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</span>
                    </div>
                  ))}
                </div>
                
                <h4 className="flex items-center text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-[#0B1A30]"><Shield className="w-5 h-5 mr-4" /> Core Tactical Assets</h4>
                <div className="grid grid-cols-1 gap-5 mb-12">
                   {selectedService.deliverables.map((item, i) => (
                     <div key={i} className="flex items-center p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-[#0B1A30] transition-all font-black text-xs uppercase tracking-widest text-[#0B1A30]">
                       <CheckCircle2 className="w-5 h-5 text-[#00A9B0] mr-5" /> {item}
                     </div>
                   ))}
                </div>

                <div className="pt-12 border-t border-slate-100 mt-auto">
                  <Button className="w-full h-24 bg-[#0B1A30] hover:bg-[#152e50] text-white rounded-[3rem] font-black text-3xl shadow-2xl transition-all" asChild>
                    <Link href="/contact">Initiate Cycle</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
