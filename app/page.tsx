'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Rocket, Target, Code, Smartphone, Brain, Search, Palette, TrendingUp, Users, CircleCheck as CheckCircle2, Lightbulb, Settings, Zap, Star, ArrowRight, Globe, Shield, Award, Clock, Quote, Sparkles } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';

export default function Home() {
  const services = [
    {
      slug: 'digital-marketing',
      icon: TrendingUp,
      title: 'Digital Marketing',
      description:
        'Data-driven strategies to boost your online presence and drive conversions.',
    },
    {
      slug: 'meta-ads',
      icon: Target,
      title: 'Meta Ads / Social Media',
      description:
        'Targeted advertising campaigns that reach your ideal audience and maximize ROI.',
    },
    {
      slug: 'web-app-development',
      icon: Code,
      title: 'Website Development',
      description:
        'Custom, responsive websites built with cutting-edge technologies and best practices.',
    },
    {
      slug: 'mobile-app-development',
      icon: Smartphone,
      title: 'Mobile App Development',
      description:
        'Native and cross-platform mobile applications for iOS and Android devices.',
    },
    {
      slug: 'ai-machine-learning',
      icon: Brain,
      title: 'AI Integrated Solutions',
      description:
        'Leverage artificial intelligence to automate processes and gain competitive advantage.',
    },
    {
      slug: 'enterprise-seo',
      icon: Search,
      title: 'SEO Optimization',
      description:
        'Improve your search rankings and organic traffic with proven SEO strategies.',
    },
    {
      slug: 'ui-ux-design',
      icon: Palette,
      title: 'UI/UX Design',
      description:
        'Beautiful, intuitive interfaces that deliver exceptional user experiences.',
    },
    {
      slug: 'branding-strategy',
      icon: Rocket,
      title: 'Branding & Strategy',
      description:
        'Build a memorable brand identity and effective marketing strategy.',
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Proven Expertise',
      description: '10+ years of experience delivering successful digital solutions',
    },
    {
      icon: Users,
      title: 'Dedicated Team',
      description: 'Expert professionals committed to your success',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Projects completed on time, every time',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control processes',
    },
  ];

  const process = [
    {
      number: '01',
      title: 'Discovery',
      description: 'Understanding your goals, challenges, and target audience',
      icon: Lightbulb,
    },
    {
      number: '02',
      title: 'Strategy',
      description: 'Creating a comprehensive roadmap for success',
      icon: Target,
    },
    {
      number: '03',
      title: 'Development',
      description: 'Building your solution with precision and excellence',
      icon: Settings,
    },
    {
      number: '04',
      title: 'Launch',
      description: 'Deploying and optimizing for maximum impact',
      icon: Rocket,
    },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'Modern online store with AI-powered recommendations',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg',
    },
    {
      title: 'Healthcare Mobile App',
      category: 'Mobile Development',
      description: 'Telemedicine app connecting patients and doctors',
      image: 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg',
    },
    {
      title: 'Digital Marketing Campaign',
      category: 'Marketing',
      description: 'Multi-channel campaign generating 300% ROI',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
    },
  ];

  const testimonials = [
    {
      name: 'Ananya Gupta',
      role: 'Co-founder, DilliKart (Delhi)',
      content:
        'Their Shopify + custom React build took our catalog live in 5 weeks and improved checkout conversions by 32%. Clear communication and fast turnarounds.',
      rating: 5,
    },
    {
      name: 'Rohan Iyer',
      role: 'Product Head, FinNova Pay (Bengaluru)',
      content:
        'The team shipped a secure UPI-ready mobile app with stellar performance. QA cycles were tight and they handled RBI compliance updates without delays.',
      rating: 5,
    },
    {
      name: 'Meera Nair',
      role: 'Marketing Lead, CarePlus Clinics (Kochi)',
      content:
        'Our SEO and Meta Ads revamp doubled appointment bookings in 3 months. They obsess over analytics and keep us in the loop with weekly reports.',
      rating: 5,
    },
    {
      name: 'Kabir Malhotra',
      role: 'Director, Malhotra Logistics (Mumbai)',
      content:
        'Techversoft digitised our fleet tracking with a clean dashboard and WhatsApp alerts. Downtime dropped and dispatch is visibly faster.',
      rating: 4,
    },
    {
      name: 'Priya Menon',
      role: 'CEO, Sattva Organics (Hyderabad)',
      content:
        'They redesigned our D2C site, set up CRO tests, and bumped average order value by 18%. The handover docs were solid for our small team.',
      rating: 5,
    },
    {
      name: 'Arjun Singh',
      role: 'Founder, EduTrail Prep (Chandigarh)',
      content:
        'Our LMS went from buggy to smooth. Page load times halved and student support tickets dropped. They also trained our in-house devs.',
      rating: 5,
    },
  ];

  const technologies = [
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'TensorFlow',
    'AWS',
    'Google Cloud',
    'MongoDB',
    'PostgreSQL',
    'Flutter',
    'Swift',
    'Kotlin',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative min-h-[92vh] flex items-center bg-[#071120] overflow-hidden pt-28 pb-10">
        {/* 45-Degree Angled Background Split */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-[#0E1C30] transform skew-x-[-45deg] translate-x-1/2 origin-top shadow-2xl transition-all duration-1000 ease-in-out" />

          {/* Subtle Decorative Elements */}
          <div className="absolute top-1/4 left-10 w-96 h-96 border-[0.5px] border-[#00A9B0]/5 rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#00A9B0] opacity-5 filter blur-[100px] animate-blob" />

          {/* Dotted Pattern for texture */}
          <div className="absolute top-40 right-20 w-32 h-64 bg-[radial-gradient(circle,#00A9B0_1.5px,transparent_1.5px)] bg-[length:24px_24px] opacity-10" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center gap-12 relative z-10">
          {/* Left Content */}
          <div className="flex-1 w-full md:w-1/2 text-white mt-10 md:mt-0">
            <div className="animate-fade-in-up">
              <span className="text-xl font-bold text-[#00A9B0] mb-4 block">
                We Are Creative
              </span>
            </div>

            <h1 className="animate-fade-in-up [animation-delay:200ms] text-5xl md:text-6xl lg:text-[4.5rem] font-bold mb-6 text-white leading-[1.1] tracking-tight">
              Customized <br />
              <span className="relative inline-block text-[#00A9B0]">
                Resolutions
                <svg className="absolute w-full h-4 -bottom-2 left-0 text-[#00A9B0]" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M0,15 C50,-5 150,-5 200,15" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span> <br />
              Suited To Your Needs
            </h1>

            <p className="animate-fade-in-up [animation-delay:400ms] text-lg text-slate-400 mb-10 leading-relaxed max-w-lg font-light">
              We empower ambitious enterprises with elite web architecture, hyper-targeted marketing,
              and powerful AI-driven platforms.
            </p>

            <div className="animate-fade-in-up [animation-delay:600ms] flex flex-col sm:flex-row gap-4 mt-8">
              <Button size="lg" className="h-[56px] px-8 text-lg bg-[#00A9B0] hover:bg-[#008f99] text-white rounded-lg border-none transition-all shadow-lg font-bold" asChild>
                <Link href="/about">
                  About Us +
                </Link>
              </Button>
              <Button size="lg" className="h-[56px] px-8 text-lg bg-[#0A162B] hover:bg-[#102642] text-white border border-slate-700/50 rounded-lg transition-all shadow-lg font-bold" asChild>
                <Link href="/services">
                  Our Services +
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Carousel Container */}
          <div className="flex-1 w-full md:w-1/2 animate-fade-in-up [animation-delay:400ms] relative mt-16 md:mt-0 px-4">
            {/* Main Image Card with Thick Border and Shadow */}
            <div className="relative p-2 md:p-4 bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-700 ease-out z-10">
              <div className="relative rounded-[2rem] overflow-hidden">
                <Carousel
                  className="w-full relative"
                  opts={{ loop: true }}
                  plugins={[Autoplay({ delay: 3500, stopOnInteraction: false }), Fade()]}
                >
                  <CarouselContent>
                    {projects.map((project, index) => (
                      <CarouselItem key={index} className="pl-0">
                        <div className="bg-[#0A162B]">
                          <div className="relative aspect-[4/3] w-full h-[350px] md:h-[450px]">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                              loading={index === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>

            {/* Decorative dots behind the card */}
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-[radial-gradient(circle,#00A9B0_2px,transparent_2px)] bg-[length:20px_20px] opacity-20 z-0" />
            <div className="absolute -left-12 -top-12 w-32 h-32 border-2 border-[#00A9B0]/30 rounded-3xl animate-[spin_10s_linear_infinite] z-0" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={`/services/${service.slug}`} className="block">
                <Card
                  className="group h-full relative overflow-hidden bg-white hover:bg-gray-50 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out"
                >
                  <div className="absolute top-0 left-0 w-1 h-0 bg-[#00A9B0] group-hover:h-full transition-all duration-300" />
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-[#00A9B0]/10 text-[#00A9B0] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#00A9B0] group-hover:text-white transition-all duration-300 shadow-sm border border-[#00A9B0]/20">
                      <service.icon size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#00A9B0] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">
                View All Services <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0B1A30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Techversoft Innovations</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Partner with a team that's committed to your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-blue-100">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that delivers results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-[#00A9B0] rounded-2xl flex items-center justify-center shadow-lg">
                    <step.icon className="text-white" size={32} />
                  </div>
                  <div className="text-6xl font-bold text-gray-100 mb-2">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-[#00A9B0]/30 -z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Success stories from our portfolio
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <Badge className="absolute top-4 right-4 bg-white text-gray-900">
                    {project.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <Button variant="link" className="p-0" asChild>
                    <Link href="/portfolio">
                      View Project <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/portfolio">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#070f1f] via-[#0c1a32] to-[#071120]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,169,176,0.2),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(0,169,176,0.18),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(0,169,176,0.12),transparent_35%)]" />
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(60deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:120px_120px]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-[#00A9B0] border border-white/10 backdrop-blur">
              <Sparkles size={16} />
              Trusted by founders across India
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">Client Testimonials</h2>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mt-3">
              Stories from brands we’ve scaled with design, engineering, and performance marketing.
            </p>
          </div>

          <Carousel
            opts={{ loop: true, align: 'start' }}
            plugins={[Autoplay({ delay: 4200, stopOnInteraction: false })]}
            className="w-full"
          >
            <CarouselContent className="-ml-6">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="pl-6 basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="h-full bg-white/10 border border-white/10 backdrop-blur-xl text-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-2">
                    <CardContent className="p-7 flex flex-col h-full gap-4">
                      <div className="flex items-center gap-3 text-amber-400">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="fill-amber-400 text-amber-400 drop-shadow" size={18} />
                        ))}
                        <span className="text-xs uppercase tracking-[0.2em] text-amber-200/80">
                          Rated
                        </span>
                      </div>

                      <div className="flex items-start gap-3 text-slate-100 leading-relaxed flex-1">
                        <div className="mt-1 text-[#00A9B0]">
                          <Quote size={20} />
                        </div>
                        <p className="italic text-slate-200/90">
                          "{testimonial.content}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00A9B0] to-[#0dd3dc] text-[#041023] font-bold flex items-center justify-center">
                          {testimonial.name
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{testimonial.name}</p>
                          <p className="text-sm text-slate-300">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powered by the latest and most reliable technologies
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className="text-lg px-6 py-3 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-default"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#00A9B0] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Let's discuss how we can help you achieve your digital goals and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link href="/contact">
                Start Your Project <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
