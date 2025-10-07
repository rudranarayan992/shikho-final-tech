import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, useLocation, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, BookOpen, Info, Mail, Home as HomeIcon } from 'lucide-react';

// --- Placeholder Page Components ---
const PlaceholderPage = ({ title, description, icon: Icon }) => (
  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] bg-gray-50 text-gray-800 p-8">
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="text-center bg-white p-12 rounded-2xl shadow-lg border"
    >
      <Icon className="h-16 w-16 mx-auto text-blue-500 mb-4" />
      <h1 className="text-4xl font-bold mb-2">{title}</h1>
      <p className="text-lg text-gray-600">{description}</p>
    </motion.div>
  </div>
);

const Home = () => <PlaceholderPage title="Welcome to ShikhoTech Academy" description="This is the home page. Your journey to a brighter future starts here!" icon={HomeIcon} />;
const Courses = () => <PlaceholderPage title="Our Courses" description="Explore our catalog of cutting-edge tech courses." icon={BookOpen} />;
const About = () => <PlaceholderPage title="About Us" description="Learn about our mission to empower the next generation of builders." icon={Info} />;
const Contact = () => <PlaceholderPage title="Contact Us" description="Have questions? We'd love to hear from you." icon={Mail} />;


// --- Typewriter Components ---
const TypewriterTitle = ({ text, className }) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayText('');
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(intervalId);
      }
    }, 100);

    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse ml-1">|</span>
    </span>
  );
};

const TypewriterTagline = ({ text, className, speed = 80 }) => {
    const [displayText, setDisplayText] = useState('');
    const [index, setIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            if (isDeleting) {
                setDisplayText(text.substring(0, index - 1));
                setIndex(index - 1);
                if (index - 1 === 0) {
                    setIsDeleting(false);
                }
            } else {
                setDisplayText(text.substring(0, index + 1));
                setIndex(index + 1);
                if (index + 1 === text.length) {
                    // Pause at the end before starting to delete
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            }
        };

        const timeout = setTimeout(handleTyping, isDeleting ? speed / 2 : speed * 1.5);
        return () => clearTimeout(timeout);
    }, [index, isDeleting, text, speed]);

    return (
        <span className={className}>
            {displayText}
            <span className="animate-pulse ml-1">|</span>
        </span>
    );
};


// --- Header Component ---
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/95 backdrop-blur-lg shadow-md sticky top-0 z-50 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center py-4">
          <motion.div className="flex flex-col items-center md:items-start space-y-1" whileHover={{ scale: 1.02 }}>
            <Link to="/" className="flex items-center space-x-3">
              <motion.img
                src="https://blogger.googleusercontent.com/img/a/AVvXsEiUgj05HbKjvUk5-Nh6ySNCOJHNMgqhpD4z8TqQDIj8QcP1dKn9OiqF-5yu2TabY7X3LcspBFY4LW370OrYj2zrf7BIGr5JQvmeT4PUMFyAHNyR4AZyG3o-W5feFlUazWE2Cn4nBEB6INSstwlpPFNQhmqu59-ocMalfVmjW0AU11WJdCOM75COrhjzfRti"
                alt="ShikhoTech Academy Logo"
                className="h-16 w-auto"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              />
              <TypewriterTitle 
                text="ShikhoTech Academy"
                className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"
              />
            </Link>
            <TypewriterTagline
              text="Build careers of tomorrow"
              className="text-md font-medium text-gray-600 pl-20"
              speed={100}
            />
          </motion.div>

          <nav className="hidden md:flex space-x-8 mt-4 md:mt-0">
            {[
              { path: '/', label: 'Home' },
              { path: '/courses', label: 'Courses' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative group text-lg"
              >
                <span
                  className={`font-semibold transition-colors ${
                    isActive(item.path)
                      ? 'text-blue-600'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-0.5 bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: isActive(item.path) ? '100%' : 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4 mt-4 md:mt-0">
            <motion.button
              className="p-2 text-gray-700 hover:text-blue-600 transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search className="h-5 w-5" />
            </motion.button>
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Enroll Now
            </motion.a>
          </div>

          <button
            className="md:hidden absolute top-8 right-5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t overflow-hidden"
            >
              <nav className="flex flex-col items-center space-y-4">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/courses', label: 'Courses' },
                  { path: '/about', label: 'About' },
                  { path: '/contact', label: 'Contact' },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`font-semibold text-lg ${
                      isActive(item.path) ? 'text-blue-600' : 'text-gray-700'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <motion.a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-center shadow-lg w-full max-w-xs"
                  onClick={() => setMobileMenuOpen(false)}
                   whileHover={{ scale: 1.05}}
                   whileTap={{ scale: 0.95 }}
                >
                  Enroll Now
                </motion.a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

// --- Main App Component ---
export default function App() {
  return (
    <HashRouter>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <main>
           <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
