import { Shield, Lock, Smartphone, Globe, Monitor, Network, Search, Code } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    slug: 'ceh-v13',
    title: 'Certified Ethical Hacker v13',
    subtitle: 'All-included',
    icon: Shield,
    duration: '12 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    slug: 'cpt',
    title: 'Certified Penetration Tester',
    subtitle: 'Professional',
    icon: Lock,
    duration: '10 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-red-500 to-red-600',
  },
  {
    id: 3,
    slug: 'capt',
    title: 'Certified Android Penetration Tester',
    subtitle: 'CAPT',
    icon: Smartphone,
    duration: '8 weeks',
    level: 'Intermediate',
    image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-green-500 to-green-600',
  },
  {
    id: 4,
    slug: 'cwpt',
    title: 'Certified Web Penetration Tester',
    subtitle: 'CWPT',
    icon: Globe,
    duration: '8 weeks',
    level: 'Intermediate',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 5,
    title: 'Certified Windows Penetration Tester',
    subtitle: 'CWPT',
    icon: Monitor,
    duration: '9 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 6,
    title: 'Certified Network Defender v3',
    subtitle: 'CND',
    icon: Network,
    duration: '10 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-teal-500 to-teal-600',
  },
  {
    id: 7,
    title: 'Certified Forensic Investigator',
    subtitle: 'CFI',
    icon: Search,
    duration: '11 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/8369684/pexels-photo-8369684.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-orange-500 to-orange-600',
  },
  {
    id: 8,
    title: 'Certified Reverse Engineer',
    subtitle: 'CRE',
    icon: Code,
    duration: '12 weeks',
    level: 'Expert',
    image: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-pink-500 to-pink-600',
  },
];

export default function Courses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Shield className="h-6 w-6" />
            <span className="font-bold text-lg">Professional Certifications Offered</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Cybersecurity & Ethical Hacking
          </h2>
          <p className="text-xl text-gray-400">Course Selection - Master the art of cybersecurity</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <Link key={course.id} to={course.slug ? `/course/${course.slug}` : '#'}>
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: -20 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -15, scale: 1.05 }}
                className="relative group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl border border-gray-700 hover:border-blue-500 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover opacity-60"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-60 group-hover:opacity-80 transition-opacity`}></div>

                  <motion.div
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold"
                    initial={{ x: 50, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {course.level}
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="bg-white/20 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center">
                      <course.icon className="h-10 w-10" />
                    </div>
                  </motion.div>
                </div>

                <div className="p-6">
                  <motion.div
                    className="text-sm text-blue-400 font-semibold mb-2"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    {course.subtitle}
                  </motion.div>
                  <h3 className="text-lg font-bold mb-4 line-clamp-2 group-hover:text-blue-400 transition">
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span>{course.duration}</span>
                    </div>
                    <motion.button
                      className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 rounded-lg text-white text-sm font-semibold"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Enroll
                    </motion.button>
                  </div>
                </div>

                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>
            </motion.div>
          </Link>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link to="/courses">
            <motion.button
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-2xl"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              View All Certifications
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
