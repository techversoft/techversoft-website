import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { services as siteServices } from '@/constants/services';

export default function Footer() {
  const services = siteServices.map(s => s.title);

  const company = ['About Us', 'Services', 'Portfolio', 'Blog', 'Contact'];

  const resources = [
    'Case Studies',
    'Documentation',
    'FAQ',
    'Support',
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-and-conditions' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IT</span>
              </div>
              <span className="text-2xl font-bold">{process.env.NEXT_PUBLIC_COMPANY_NAME || 'Techversoft Innovations'}</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering businesses with cutting-edge technology solutions. From
              digital marketing to AI integration, we transform ideas into reality.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400" />
                <span>{process.env.NEXT_PUBLIC_PHONE}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400" />
                <span>{process.env.NEXT_PUBLIC_EMAIL}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-blue-400" />
                <span>{process.env.NEXT_PUBLIC_ADDRESS}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {siteServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'About Us' ? '/about' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 Techversoft Innovations. All rights reserved.
            </p>
            <div className="flex space-x-6">
              {[
                { Icon: Facebook, href: process.env.NEXT_PUBLIC_FACEBOOK },
                { Icon: Twitter, href: process.env.NEXT_PUBLIC_TWITTER },
                { Icon: Linkedin, href: process.env.NEXT_PUBLIC_LINKEDIN },
                { Icon: Instagram, href: process.env.NEXT_PUBLIC_INSTAGRAM },
                { Icon: Youtube, href: process.env.NEXT_PUBLIC_YOUTUBE },
              ].map(
                ({ Icon, href }, index) => (
                  <a
                    key={index}
                    href={href || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    <Icon size={20} />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-950/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <h3 className="text-xl font-semibold mb-4 md:mb-0">
              Subscribe to Our Newsletter
            </h3>
            <div className="flex w-full md:w-auto space-x-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-gray-700 text-white placeholder:text-gray-400 w-64"
              />
              <Button className="bg-blue-600 hover:bg-blue-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
