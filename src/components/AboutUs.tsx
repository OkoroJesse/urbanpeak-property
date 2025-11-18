import React from 'react';
import { Award, Users, Building, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutUs() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1762075314731-43d62a33c1f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZWFsJTIwZXN0YXRlJTIwb2ZmaWNlfGVufDF8fHx8MTc2MzQwNzc5Nnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="About Luxe Estate"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-amber-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <div className="text-center">
                <p className="mb-1">Years of</p>
                <p className="mb-1">Experience</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-amber-600 uppercase tracking-wide">About Us</span>
            <h2 className="text-gray-900 mt-2 mb-6">
              Your Trusted Real Estate Partner Since 1998
            </h2>
            <p className="text-gray-600 mb-6">
              At Luxe Estate, we are committed to providing exceptional real estate services that
              exceed expectations. With over 25 years of experience in the industry, we have helped
              thousands of clients find their dream homes and make sound investment decisions.
            </p>
            <p className="text-gray-600 mb-8">
              Our mission is to deliver personalized service, expert guidance, and unparalleled
              market knowledge. We believe in building lasting relationships based on trust,
              integrity, and results.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Building className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">2,500+</p>
                    <p className="text-gray-600 text-sm">Properties Sold</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">5,000+</p>
                    <p className="text-gray-600 text-sm">Happy Clients</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">50+</p>
                    <p className="text-gray-600 text-sm">Awards Won</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">98%</p>
                    <p className="text-gray-600 text-sm">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>

            <button className="bg-amber-600 text-white px-8 py-4 rounded-lg hover:bg-amber-700 transition-colors">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}