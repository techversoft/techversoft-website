'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CircleCheck as CheckCircle2 } from 'lucide-react';
import { services } from '@/constants/services';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: process.env.NEXT_PUBLIC_PHONE || '+1 (555) 123-4567',
      link: `tel:${process.env.NEXT_PUBLIC_PHONE}`,
    },
    {
      icon: Mail,
      title: 'Email',
      details: process.env.NEXT_PUBLIC_EMAIL || 'hello@itsolutions.com',
      link: `mailto:${process.env.NEXT_PUBLIC_EMAIL}`,
    },
    {
      icon: MapPin,
      title: 'Office',
      details: process.env.NEXT_PUBLIC_ADDRESS || '123 Tech Street, Silicon Valley, CA 94025',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon - Fri: 9:00 AM - 6:00 PM PST',
      link: '#',
    },
  ];

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity. A typical website takes 4-8 weeks, while mobile apps can take 3-6 months.',
    },
    {
      question: 'What are your payment terms?',
      answer: 'We typically work with a 50% upfront payment and 50% upon completion. For larger projects, we can arrange milestone-based payments.',
    },
    {
      question: 'Do you provide ongoing support?',
      answer: 'Yes! We offer various maintenance and support packages to ensure your solution continues to perform optimally.',
    },
    {
      question: 'Can you work with our existing systems?',
      answer: 'Absolutely. We specialize in integrating new solutions with existing infrastructure and can work with a wide range of technologies.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1A30]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Let's build <br />
              <span className="text-[#00A9B0]">something great.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              Have a project in mind? We'd love to hear about it. Reach out today and let's discuss how we can transform your digital presence.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split Section */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-start">
            
            {/* Left: Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100">
              <div className="flex items-center space-x-3 mb-10">
                <div className="w-12 h-12 bg-[#00A9B0]/10 rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-[#00A9B0]" size={24} />
                </div>
                <h2 className="text-3xl font-bold">Send a Message</h2>
              </div>

              {submitted ? (
                <div className="py-20 text-center animate-fade-in">
                  <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-lg text-gray-600">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-12 border-gray-200 focus:border-[#00A9B0] focus:ring-[#00A9B0] transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-12 border-gray-200 focus:border-[#00A9B0] focus:ring-[#00A9B0] transition-all"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="h-12 border-gray-200 focus:border-[#00A9B0] focus:ring-[#00A9B0] transition-all"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-700">Requested Service</Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange as any}
                        required
                        className="w-full h-12 px-3 rounded-md border border-gray-200 bg-white focus:border-[#00A9B0] focus:ring-[#00A9B0] outline-none transition-all text-sm"
                      >
                        <option value="">Select a service</option>
                        {services.map(s => (
                          <option key={s.slug} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-semibold text-gray-700">Your Project Details</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="min-h-[150px] border-gray-200 focus:border-[#00A9B0] focus:ring-[#00A9B0] transition-all"
                      placeholder="Type your project details here..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-14 bg-[#00A9B0] hover:bg-[#008f99] text-white font-bold text-lg rounded-xl shadow-lg shadow-[#00A9B0]/20 transition-all active:scale-[0.98]">
                    Send Your Inquiry <Send className="ml-2" size={20} />
                  </Button>
                </form>
              )}
            </div>

            {/* Right: Info and Map */}
            <div className="space-y-8">
              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 bg-[#0B1A30] text-white rounded-3xl">
                  <Phone className="text-[#00A9B0] mb-4" size={24} />
                  <p className="text-sm text-slate-400 mb-1">Call Us</p>
                  <p className="text-lg font-bold">{process.env.NEXT_PUBLIC_PHONE}</p>
                </div>
                <div className="p-6 bg-slate-50 text-[#0B1A30] rounded-3xl border border-gray-100">
                  <Mail className="text-[#00A9B0] mb-4" size={24} />
                  <p className="text-sm text-gray-500 mb-1">Email Us</p>
                  <p className="text-lg font-bold">{process.env.NEXT_PUBLIC_EMAIL}</p>
                </div>
              </div>

              {/* Map Container */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#00A9B0] to-[#0B1A30] rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative h-[480px] bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.382283038652!2d78.38048991487719!3d17.448289988042457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x11bbe7be7792411b!2sHITEC%20City%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1625555555555"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    className="grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  
                  {/* Overlay Address Box */}
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#0B1A30]/90 backdrop-blur-md text-white rounded-2xl shadow-2xl">
                    <div className="flex items-start space-x-4">
                      <MapPin className="text-[#00A9B0] mt-1 shrink-0" size={20} />
                      <div>
                        <p className="font-bold text-lg mb-1">{process.env.NEXT_PUBLIC_COMPANY_NAME} HQ</p>
                        <p className="text-slate-300 text-sm">{process.env.NEXT_PUBLIC_ADDRESS}</p>
                        <div className="flex items-center space-x-2 mt-4 text-[#00A9B0] text-xs font-bold tracking-widest uppercase">
                          <Clock size={14} />
                          <span>Mon - Fri: 9:00 AM - 6:00 PM PST</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section - Clean Layout */}
      <section className="py-24 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Common Questions</h2>
              <p className="text-xl text-gray-600">
                Quick answers to the most frequent inquiries from our clients.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {faqs.map((faq, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-4">
                  <span className="text-4xl font-bold text-[#00A9B0]/20 group-hover:text-[#00A9B0]/40 transition-colors">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-[#00A9B0] transition-colors">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
