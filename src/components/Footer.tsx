import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div>
                <div className="font-bold text-xl">KURSA</div>
                <div className="text-sm text-gray-400">Kisii University</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Kenya's premier university roller skating team, pioneering
              excellence and building community through the art of skating.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <div className="space-y-3">
              <a
                href="#about"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                About KURSA
              </a>
              <a
                href="#disciplines"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Our Disciplines
              </a>
              <a
                href="#join"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Why Join
              </a>
              <a
                href="#team"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Meet the Team
              </a>
              <a
                href="#contact"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Disciplines */}
          <div>
            <h3 className="font-bold text-lg mb-6">Skating Disciplines</h3>
            <div className="space-y-3">
              <div className="text-gray-400">Inline Skating</div>
              <div className="text-gray-400">Street Skating</div>
              <div className="text-gray-400">Slalom Skating</div>
              <div className="text-gray-400">Speed Skating</div>
              <div className="text-gray-400">Rollball</div>
              <div className="text-gray-400">
                Football Skating
                <span className="ml-2 text-xs bg-pink-500 text-white px-2 py-1 rounded-full">
                  NEW!
                </span>
              </div>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6">Stay Connected</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">kursa@kisii.ac.ke</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">+254 700 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">
                  Kisii University, Kenya
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div>
              <h4 className="font-medium text-sm mb-3">Get Updates</h4>
              <div className="flex space-x-2">
                <Input
                  placeholder="Your email"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 Kisii University Roller Skating Association. All rights
              reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Code of Conduct
              </a>
            </div>
          </div>
        </div>

        {/* University Affiliation */}
        <div className="py-4 border-t border-gray-800">
          <div className="text-center">
            <p className="text-gray-500 text-xs">
              Proudly affiliated with Kisii University • Building champions, one
              skate at a time
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
