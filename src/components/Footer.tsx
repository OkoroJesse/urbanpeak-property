import React from 'react';
import { Building2, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-8 h-8 text-amber-600" />
              <span className="text-white">Luxe Estate</span>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner in finding the perfect property. We deliver exceptional real
              estate services with integrity and professionalism.
            </p>
            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-amber-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#properties" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Properties
                </a>
              </li>
              <li>
                <a href="#agents" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Our Agents
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-white mb-6">Categories</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Luxury Homes
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Short Let
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Land
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Duplexes
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                  Commercial
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information Column */}
          <div>
            <h3 className="text-white mb-6">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  123 Luxury Avenue, Suite 100
                  <br />
                  Beverly Hills, CA 90210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-400 hover:text-amber-600 transition-colors">
                  +1 (234) 567-8900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <a href="mailto:info@luxeestate.com" className="text-gray-400 hover:text-amber-600 transition-colors">
                  info@luxeestate.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Luxe Estate. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
