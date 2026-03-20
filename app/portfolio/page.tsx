'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Mobile Apps', 'Marketing', 'AI Solutions', 'Design'];

  const projects = [
    {
      title: 'E-Commerce Revolution',
      category: 'Web Development',
      description: 'Modern online store with AI-powered product recommendations and real-time inventory management.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg',
      tags: ['React', 'Node.js', 'AI', 'Stripe'],
      results: '+300% Sales Increase',
    },
    {
      title: 'HealthConnect Mobile App',
      category: 'Mobile Apps',
      description: 'Telemedicine platform connecting patients with healthcare providers for virtual consultations.',
      image: 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg',
      tags: ['React Native', 'Firebase', 'WebRTC'],
      results: '50K+ Active Users',
    },
    {
      title: 'Digital Marketing Campaign',
      category: 'Marketing',
      description: 'Multi-channel marketing campaign for a startup, achieving remarkable growth in brand awareness.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
      tags: ['Google Ads', 'Meta Ads', 'SEO'],
      results: '400% ROI',
    },
    {
      title: 'AI-Powered Analytics Platform',
      category: 'AI Solutions',
      description: 'Advanced analytics dashboard with machine learning predictions for business intelligence.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
      tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      results: '70% Time Savings',
    },
    {
      title: 'FinTech Mobile Application',
      category: 'Mobile Apps',
      description: 'Secure banking app with biometric authentication and real-time transaction tracking.',
      image: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg',
      tags: ['Flutter', 'Blockchain', 'AWS'],
      results: '100K+ Downloads',
    },
    {
      title: 'Restaurant Booking System',
      category: 'Web Development',
      description: 'Comprehensive reservation platform with table management and customer loyalty program.',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
      tags: ['Next.js', 'Stripe', 'MongoDB'],
      results: '+250% Bookings',
    },
    {
      title: 'Brand Identity Redesign',
      category: 'Design',
      description: 'Complete brand overhaul including logo, color palette, and marketing materials.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
      tags: ['Figma', 'Adobe Suite', 'Brand Strategy'],
      results: '150% Brand Recognition',
    },
    {
      title: 'Social Media Growth Strategy',
      category: 'Marketing',
      description: 'Comprehensive social media strategy resulting in exponential follower growth and engagement.',
      image: 'https://images.pexels.com/photos/1449844/pexels-photo-1449844.jpeg',
      tags: ['Instagram', 'TikTok', 'Content Strategy'],
      results: '500K+ New Followers',
    },
    {
      title: 'Smart Home IoT Platform',
      category: 'AI Solutions',
      description: 'Intelligent home automation system with voice control and predictive algorithms.',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      tags: ['IoT', 'AI', 'React', 'AWS IoT'],
      results: '25K+ Installations',
    },
  ];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-32 pb-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#0B1A30]">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our successful projects and see how we've helped businesses
              achieve their digital transformation goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 sticky top-20 bg-white/95 backdrop-blur-md shadow-sm z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? 'default' : 'outline'}
                className="transition-all duration-200"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <Badge className="absolute top-4 right-4 bg-white text-gray-900">
                    {project.category}
                  </Badge>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-[#00A9B0] text-white mb-2">
                      {project.results}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <Link href="/contact">
                      Request Similar Project <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Success by the Numbers</h2>
            <p className="text-xl text-gray-600">Real results from real projects</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Projects Delivered' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '300%', label: 'Average ROI' },
              { number: '150+', label: 'Happy Clients' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-[#00A9B0] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0B1A30] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Create Your Success Story
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join the ranks of successful businesses that have transformed their
            digital presence with Techversoft Innovations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Start Your Project</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
