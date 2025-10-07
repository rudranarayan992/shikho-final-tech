import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-300 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <motion.img
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgMTAyWcLA1v-12B7LaUlPTXd6x9u6_TMqE6I_fuzRglv1D9vKhEZGi8kpJy7_2A4spT3ZXKhRS7AMK_mHKj865QnDKT_bf7mmmpgV-5xFWFE4O7EtbMx4pa29NznnWoPRIbrC737B7JMbPrFR_ZhoFX-PZPFsmLZRhY-fx1dBkxd28GYncwjr8X0wc8bH7/s370/Screenshot_2025-10-07_170427-removebg-preview.png"
                alt="ShikhoTech Academy Logo"
                className="h-10 w-auto"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              />
              <h3 className="text-white text-xl font-bold">ShikhoTech Academy</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering learners worldwide with quality cybersecurity education and professional skills development.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="bg-slate-800 p-2.5 rounded-full hover:bg-blue-600 transition-all border border-slate-700 hover:border-blue-500"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Courses', to: '/courses' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-blue-400 transition flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all mr-0 group-hover:mr-2"></span>
                  Enroll Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Categories</h4>
            <ul className="space-y-3">
              {['Cybersecurity', 'Penetration Testing', 'Ethical Hacking', 'Network Security', 'Cloud Security'].map(
                (category) => (
                  <li key={category}>
                    <a href="#" className="hover:text-blue-400 transition flex items-center group">
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all mr-0 group-hover:mr-2"></span>
                      {category}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1 group-hover:scale-110 transition" />
                <span className="group-hover:text-white transition">
                  Kolkata, West Bengal 700034
                </span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0 group-hover:scale-110 transition" />
                <a href="tel:+918515829874" className="group-hover:text-white transition">
                  +91 85158 29874
                </a>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0 group-hover:scale-110 transition" />
                <a href="mailto:shikhotechacademy@gmail.com" className="group-hover:text-white transition">
                  shikhotechacademy@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2025 ShikhoTech Academy. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
