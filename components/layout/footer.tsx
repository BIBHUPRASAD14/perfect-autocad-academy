import Link from 'next/link';
import { Compass, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900/80 border-t border-slate-800 text-slate-300 py-16 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-poppins font-bold text-xl tracking-tight text-white uppercase">
                Perfect<span className="text-[#2563EB]">AutoCAD</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Professional 2D AutoCAD drafting, EDM Wire Cut machine operation, and CNC Wire Cut programming.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link href="#" className="hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-blue-400 transition-colors"><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Courses', 'Services', 'Portfolio'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['2D AutoCAD Drafting', 'Wire Cut Programming', 'EDM Machine Operation', 'Manufacturing Drawings', 'PDF to DWG'].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li>Kalyan, Maharashtra, India</li>
              <li className="pt-3">
                <a href="mailto:b.a.bhattacharjee18@gmail.com" className="hover:text-white transition-colors">b.a.bhattacharjee18@gmail.com</a>
              </li>
              <li>
                <a href="tel:+918291748035" className="hover:text-white transition-colors">+91 82917 48035</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Perfect AutoCAD Academy. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
