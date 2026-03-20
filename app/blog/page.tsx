'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'SEO', 'AI', 'Web Development', 'Digital Marketing', 'Mobile Apps'];

  const articles = [
    {
      title: '10 Essential SEO Strategies for 2024',
      excerpt: 'Discover the latest SEO techniques that will boost your website\'s visibility and drive organic traffic in the competitive digital landscape.',
      category: 'SEO',
      author: 'Sarah Johnson',
      date: 'March 15, 2024',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg',
      readTime: '8 min read',
    },
    {
      title: 'How AI is Transforming Business Operations',
      excerpt: 'Explore how artificial intelligence is revolutionizing business processes, from customer service automation to predictive analytics.',
      category: 'AI',
      author: 'Michael Chen',
      date: 'March 12, 2024',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
      readTime: '10 min read',
    },
    {
      title: 'The Future of Web Development: Trends to Watch',
      excerpt: 'Stay ahead of the curve with these emerging web development trends that are shaping the future of digital experiences.',
      category: 'Web Development',
      author: 'David Rodriguez',
      date: 'March 10, 2024',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
      readTime: '7 min read',
    },
    {
      title: 'Maximizing ROI with Digital Marketing',
      excerpt: 'Learn proven strategies to increase your return on investment through targeted digital marketing campaigns and data-driven decisions.',
      category: 'Digital Marketing',
      author: 'Emily Taylor',
      date: 'March 8, 2024',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
      readTime: '6 min read',
    },
    {
      title: 'Mobile App Development: Native vs Cross-Platform',
      excerpt: 'A comprehensive comparison to help you choose the right approach for your mobile app development project.',
      category: 'Mobile Apps',
      author: 'James Wilson',
      date: 'March 5, 2024',
      image: 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg',
      readTime: '9 min read',
    },
    {
      title: 'AI-Powered Chatbots: Best Practices',
      excerpt: 'Implement effective AI chatbots that enhance customer experience and streamline your support operations.',
      category: 'AI',
      author: 'Sarah Johnson',
      date: 'March 3, 2024',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg',
      readTime: '7 min read',
    },
    {
      title: 'Local SEO: Dominating Your Geographic Market',
      excerpt: 'Master local SEO strategies to attract nearby customers and dominate search results in your area.',
      category: 'SEO',
      author: 'Michael Chen',
      date: 'March 1, 2024',
      image: 'https://images.pexels.com/photos/196650/pexels-photo-196650.jpeg',
      readTime: '8 min read',
    },
    {
      title: 'Progressive Web Apps: The Future is Now',
      excerpt: 'Discover why PWAs are becoming the preferred choice for businesses looking to deliver app-like experiences on the web.',
      category: 'Web Development',
      author: 'David Rodriguez',
      date: 'February 28, 2024',
      image: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg',
      readTime: '10 min read',
    },
    {
      title: 'Social Media Marketing Trends 2024',
      excerpt: 'Stay competitive with the latest social media marketing trends and strategies that drive engagement and conversions.',
      category: 'Digital Marketing',
      author: 'Emily Taylor',
      date: 'February 25, 2024',
      image: 'https://images.pexels.com/photos/1449844/pexels-photo-1449844.jpeg',
      readTime: '6 min read',
    },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-32 pb-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#0B1A30]">
              Our Blog
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Insights, tips, and trends in digital technology and marketing
            </p>
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-4 bg-white sticky top-20 z-40 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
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
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <Card
                  key={index}
                  className="overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <Badge className="absolute top-4 right-4 bg-[#00A9B0] text-white">
                      {article.category}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center">
                        <User size={16} className="mr-1" />
                        {article.author}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {article.readTime}
                      </Badge>
                      <Button variant="link" className="p-0 h-auto text-[#00A9B0]" asChild>
                        <Link href="#">
                          Read More <ArrowRight className="ml-1" size={16} />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter for the latest insights and updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-12"
            />
            <Button size="lg" className="sm:w-auto">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
