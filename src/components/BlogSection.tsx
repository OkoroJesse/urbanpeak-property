import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const blogPosts = [
  {
    id: 1,
    title: '10 Tips for First-Time Home Buyers in 2024',
    excerpt:
      'Buying your first home can be overwhelming. Here are essential tips to help you navigate the process with confidence and make informed decisions.',
    author: 'Sarah Johnson',
    date: 'November 10, 2025',
    category: 'Buying Guide',
    image: 'https://images.unsplash.com/photo-1638369022547-1c763b1b9b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBob3VzZXxlbnwxfHx8fDE3NjMzOTU5ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    title: 'The Ultimate Guide to Luxury Property Investment',
    excerpt:
      'Learn how to build wealth through strategic luxury property investments. Discover the key factors that make a property a sound investment.',
    author: 'Michael Chen',
    date: 'November 5, 2025',
    category: 'Investment',
    image: 'https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2V8ZW58MXx8fHwxNzYzMzkyMDAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Market Trends: What to Expect in Real Estate 2025',
    excerpt:
      'Stay ahead of the curve with our comprehensive analysis of emerging real estate market trends and predictions for the coming year.',
    author: 'Emily Rodriguez',
    date: 'October 28, 2025',
    category: 'Market Analysis',
    image: 'https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MzQwNzIzMHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-600 uppercase tracking-wide">Latest Insights</span>
          <h2 className="text-gray-900 mt-2 mb-4">
            From Our Blog
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest real estate news, market insights, and expert advice from
            our team of professionals.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">{post.excerpt}</p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>

                {/* Read More */}
                <button className="text-amber-600 hover:text-amber-700 flex items-center gap-2 group">
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-amber-600 text-white px-8 py-4 rounded-lg hover:bg-amber-700 transition-colors">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}
