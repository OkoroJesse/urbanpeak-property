import React from 'react';
import { Shield, UserCheck, Headphones, Lock } from 'lucide-react';

const benefits = [
  {
    id: 1,
    title: 'Verified Listings',
    description:
      'Every property is thoroughly verified and inspected to ensure authenticity and quality standards.',
    icon: Shield,
  },
  {
    id: 2,
    title: 'Trusted Agents',
    description:
      'Work with certified professionals who have proven track records and extensive market knowledge.',
    icon: UserCheck,
  },
  {
    id: 3,
    title: 'Fast Support',
    description:
      '24/7 customer support ready to assist you at every step of your real estate journey.',
    icon: Headphones,
  },
  {
    id: 4,
    title: 'Secure Process',
    description:
      'End-to-end encrypted transactions and secure payment gateways for complete peace of mind.',
    icon: Lock,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-600 uppercase tracking-wide">Why Choose Us</span>
          <h2 className="text-gray-900 mt-2 mb-4">
            The Luxe Estate Advantage
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide a seamless real estate experience with industry-leading service and support.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.id}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-amber-200"
              >
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
