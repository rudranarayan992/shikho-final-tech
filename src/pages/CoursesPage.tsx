import { Shield, Clock, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import ToolsSection from '../components/ToolsSection';
import ReasonsToJoin from '../components/ReasonsToJoin';
import CertificateSection from '../components/CertificateSection';
import TrustedByLearners from '../components/TrustedByLearners';

const coursesData = [
  {
    id: 1,
    slug: 'ceh-v13',
    name: 'Certified Ethical Hacker v13 (All-included)',
    rating: 5,
    price: 79999,
    duration: '12 weeks',
    students: '1200+',
    lessons: 120,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5eTL_8aT6xLge_RX-Y-j39_9-APrUu5JtF3HjJ0PefpUiRzM8grxdOKnZjrFvrraSdHVrKWe6gsa1db5nfgFrd2bqIKcDQa3srar5LhWfPBs1M35OuykPi64rw76p6uO4gWxBnJk8qFlKU43ED26sckDV7drHSM2dXNuqYnICokrew1Aj4vne0aibkccj/s942/Screenshot%202025-10-06%20213922.png',
    description: 'Complete CEH v13 certification program covering advanced ethical hacking techniques, penetration testing, and security auditing.',
    level: 'Advanced',
  },
  {
    id: 2,
    slug: 'cpt',
    name: 'Certified Penetration Tester',
    rating: 5,
    price: 45999,
    duration: '10 weeks',
    students: '1100+',
    lessons: 75,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMKEsJcZiHNF7_Nc1WdybFgjw12_GktfjzoPnUwuAdmn1RN-WTLy_Ws-JbqDgyZ3CYEzthUxsLjshDC0InRGOEUVSRpE689nwGnX6H1iqI66ErYBHnBFVf7LfPljBcZDofxxj-8rLyfQvNvprW62w7sXTcoOZyW3EJXRTT8Q3cBLbXz-Kb9l0gU08Df_Lv/s953/Screenshot%202025-10-06%20213909.png',
    description: 'Master penetration testing techniques, vulnerability assessment, and ethical hacking methodologies.',
    level: 'Advanced',
  },
  {
    id: 3,
    slug: 'capt',
    name: 'Certified Android Penetration Tester (CAPT)',
    rating: 4,
    price: 34999,
    duration: '8 weeks',
    students: '850+',
    lessons: 55,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjW-2F5UhZL5xiBSNOQkooOGX-19SKShPeSL3PEcTuaNWqWr9dyVicAqUaNGcrqRzfJmL5XAhdqv3bnJJvZwo_NTxo8c-47ljTXTmakPLE6HsVCOC4kGVcuqblHf3tIWV1O4PT-SGRced2dBPwH7i_M9UEsLPAYvVEWb0r5JlXqljufNAMvtUK2ffxLXuJw/s952/Screenshot%202025-10-06%20213937.png',
    description: 'Learn Android application security testing, mobile penetration testing, and vulnerability analysis.',
    level: 'Intermediate',
  },
  {
    id: 4,
    slug: 'cwpt',
    name: 'Certified Web Penetration Tester (CWPT)',
    rating: 5,
    price: 39999,
    duration: '8 weeks',
    students: '950+',
    lessons: 65,
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Master web application security testing, OWASP Top 10, and advanced web exploitation techniques.',
    level: 'Intermediate',
  },
  {
    id: 5,
    name: 'Certified Windows Penetration Tester (CWPT)',
    rating: 5,
    price: 42999,
    duration: '9 weeks',
    students: '920+',
    lessons: 70,
    image: 'https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Advanced Windows security assessment, Active Directory attacks, and privilege escalation techniques.',
    level: 'Advanced',
  },
  {
    id: 6,
    name: 'Certified Network Defender v3 (CND)',
    rating: 5,
    price: 55999,
    duration: '10 weeks',
    students: '1020+',
    lessons: 85,
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comprehensive network defense strategies, intrusion detection, and security monitoring techniques.',
    level: 'Advanced',
  },
  {
    id: 7,
    name: 'Certified Forensic Investigator (CFI)',
    rating: 4,
    price: 48999,
    duration: '11 weeks',
    students: '780+',
    lessons: 80,
    image: 'https://images.pexels.com/photos/8369684/pexels-photo-8369684.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Learn digital forensics, incident response, evidence collection, and forensic analysis techniques.',
    level: 'Advanced',
  },
  {
    id: 8,
    name: 'Certified Reverse Engineer (CRE)',
    rating: 5,
    price: 65999,
    duration: '12 weeks',
    students: '650+',
    lessons: 95,
    image: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Master reverse engineering, malware analysis, and binary exploitation for advanced security research.',
    level: 'Expert',
  },
];

export default function CoursesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="min-h-screen bg-gray-50 pattern-dots">
      <motion.div
        className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Shield className="h-6 w-6" />
            <span className="font-bold text-lg">Professional Certifications Offered</span>
          </motion.div>
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Cybersecurity & Ethical Hacking
          </motion.h1>
          <motion.p
            className="text-xl text-blue-100"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Master the art of cybersecurity with industry-leading certification programs
          </motion.p>
        </div>
      </motion.div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course, index) => (
            <Link key={course.id} to={course.slug ? `/course/${course.slug}` : '#'}>
              <motion.div
                initial={{ opacity: 0, y: 50, rotateY: -10 }}
                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 50, rotateY: -10 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03, rotateY: 2 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 cursor-pointer"
              >
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-blue-600 font-bold text-lg">₹{course.price.toLocaleString()}</span>
                </div>
                <div className="absolute top-4 left-4 bg-blue-600 px-3 py-1 rounded-full text-sm font-semibold text-white">
                  {course.level}
                </div>
                <div className="absolute bottom-4 left-4 flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < course.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {course.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4 pb-4 border-b">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-600" />
                    <span>{course.students}</span>
                  </div>
                </div>
                <motion.a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold text-center hover:from-blue-700 hover:to-blue-800 transition"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Enroll Now
                </motion.a>
              </div>
            </motion.div>
          </Link>
          ))}
        </div>
      </div>

      <ToolsSection />
      <ReasonsToJoin />
      <CertificateSection />
      <TrustedByLearners />
    </div>
  );
}
