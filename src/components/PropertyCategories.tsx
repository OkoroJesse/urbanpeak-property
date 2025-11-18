import React from 'react';
import { Building2, Home, Key, MapIcon, Building, Briefcase } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Apartments',
    count: '156 Properties',
    icon: Building2,
  },
  {
    id: 2,
    name: 'Luxury Homes',
    count: '89 Properties',
    icon: Home,
  },
  {
    id: 3,
    name: 'Short Let',
    count: '124 Properties',
    icon: Key,
  },
  {
    id: 4,
    name: 'Land',
    count: '67 Properties',
    icon: MapIcon,
  },
  {
    id: 5,
    name: 'Duplexes',
    count: '92 Properties',
    icon: Building,
  },
  {
    id: 6,
    name: 'Commercial',
    count: '73 Properties',
    icon: Briefcase,
  },
];

export function PropertyCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-600 uppercase tracking-wide">Browse by Category</span>
          <h2 className="text-gray-900 mt-2 mb-4">
            Property Categories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of property types to find exactly what you're looking for.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-amber-50 hover:shadow-lg transition-all duration-300 cursor-pointer group border border-transparent hover:border-amber-200"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:bg-amber-600 transition-colors">
                  <Icon className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-gray-500 text-sm">{category.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
