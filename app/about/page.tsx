'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target, Eye, Award, Users, TrendingUp, Globe, Code, Lightbulb, Heart, Zap, Shield, CircleCheck as CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every project we undertake.',
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our success. We prioritize your needs.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative solutions.',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We operate with transparency, honesty, and accountability.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '150+', label: 'Happy Clients' },
    { number: '50+', label: 'Team Members' },
    { number: '10+', label: 'Years Experience' },
  ];

  const team = [
    {
      name: 'John Anderson',
      role: 'CEO & Founder',
      description: 'Visionary leader with 15+ years in tech innovation',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
    },
    {
      name: 'Sarah Miller',
      role: 'CTO',
      description: 'Technology expert specializing in AI and cloud solutions',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg',
    },
    {
      name: 'David Chen',
      role: 'Head of Marketing',
      description: 'Digital marketing strategist with proven track record',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Design Director',
      description: 'Award-winning designer passionate about user experience',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    },
  ];

  const expertise = [
    'Digital Transformation',
    'Cloud Migration',
    'AI & Machine Learning',
    'Custom Software Development',
    'Mobile App Innovation',
    'Data Analytics',
    'Cybersecurity',
    'UI/UX Design Excellence',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-32 pb-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#0B1A30]">
              About {process.env.NEXT_PUBLIC_COMPANY_NAME || 'Techversoft Innovations'}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are a team of passionate professionals dedicated to transforming
              businesses through innovative technology solutions and strategic digital
              marketing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2014, {process.env.NEXT_PUBLIC_COMPANY_NAME || 'Techversoft Innovations'} has grown from a small startup to a
                leading provider of comprehensive digital services. We combine technical
                expertise with creative innovation to deliver solutions that drive real
                business results.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our multidisciplinary team brings together specialists in web
                development, mobile apps, AI, digital marketing, and design. We work
                collaboratively with our clients to understand their unique challenges
                and create tailored solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                {expertise.map((item, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg"
                  alt="Team collaboration"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#00A9B0]/10 rounded-2xl -z-10 border border-[#00A9B0]/20" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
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

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Card className="p-8 border-2 border-blue-100">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#00A9B0]/10 rounded-2xl flex items-center justify-center border border-[#00A9B0]/20">
                  <Target className="text-[#00A9B0]" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower businesses of all sizes with innovative technology solutions
                that drive growth, enhance efficiency, and create lasting competitive
                advantages. We are committed to delivering excellence through
                collaboration, innovation, and unwavering dedication to our clients'
                success.
              </p>
            </Card>

            <Card className="p-8 border-2 border-purple-100">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#0B1A30]/5 rounded-2xl flex items-center justify-center border border-[#0B1A30]/10">
                  <Eye className="text-[#0B1A30]" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To be the global leader in digital transformation, recognized for our
                innovative solutions, exceptional service, and transformative impact on
                businesses worldwide. We envision a future where technology seamlessly
                enhances every aspect of business operations.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#00A9B0]/10 rounded-2xl flex items-center justify-center border border-[#00A9B0]/20">
                    <value.icon className="text-[#00A9B0]" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The talented individuals driving innovation and excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0B1A30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Work With Us?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              We deliver results that matter
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Proven Results',
                description: 'Track record of successful projects and satisfied clients',
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Skilled professionals with diverse expertise',
              },
              {
                icon: Zap,
                title: 'Agile Approach',
                description: 'Flexible methodology that adapts to your needs',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <item.icon size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-blue-100 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let's collaborate and bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
