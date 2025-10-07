import { BookOpen, Youtube, Briefcase, Award, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const reasons = [
  {
    icon: BookOpen,
    title: 'Industry-leading curriculum',
    description:
      'All our courses follow industry-leading curriculum to ensure the most advanced training for our learners. We update our curriculum periodically, in compliance with the latest trends in the market.',
    color: 'bg-blue-500',
  },
  {
    icon: Youtube,
    title: 'Live mentorship by industry experts & Recorded Videos',
    description:
      'We offer live classes by industry experts in both offline and online modes. We provide recorded videos of every live class so that our learners can always keep track of each class, including the missed ones.',
    color: 'bg-red-500',
  },
  {
    icon: Briefcase,
    title: 'Capstone projects',
    description:
      'Our courses are backed by industry-relevant capstone projects that help our learners develop real-world skills through practical training.',
    color: 'bg-green-500',
  },
  {
    icon: Award,
    title: 'Placement Assistance',
    description:
      'We are backed by a curated roster of placement partners that enables us to support our learners with 100% placement assistance. We also conduct mock interview sessions and communication classes to help them crack job interviews like a pro.',
    color: 'bg-orange-500',
  },
  {
    icon: FileCheck,
    title: 'Get industry relevant certificate',
    description:
      'Earn globally recognized certifications upon course completion. Our certificates are valued by top employers and demonstrate your expertise in cybersecurity.',
    color: 'bg-purple-500',
  },
];

export default function ReasonsToJoin() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Reasons to Join Us
          </h2>
          <p className="text-xl text-gray-600">
            Why ShikhoTech Academy is your best choice for cybersecurity education
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 50, scale: 0.9 }
              }
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: 'easeOut',
              }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <motion.div
                className={`${reason.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-white`}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <reason.icon className="h-8 w-8" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Journey Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
