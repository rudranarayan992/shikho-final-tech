import { Award, CheckCircle, Trophy, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

// Define a type for our benefit objects for better type safety
interface Benefit {
  icon: React.ElementType; // Use React.ElementType for component icons
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: Award,
    title: 'Industry Recognition',
    description: 'Certificates recognized by top employers worldwide',
  },
  {
    icon: CheckCircle,
    title: 'Verified Skills',
    description: 'Demonstrate your expertise with verified credentials',
  },
  {
    icon: Trophy,
    title: 'Career Advancement',
    description: 'Boost your resume and stand out from the competition',
  },
  {
    icon: Users,
    title: 'Professional Network',
    description: 'Join our alumni network of successful professionals',
  },
];

export default function CertificateSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Award className="h-20 w-20 text-yellow-400" /> {/* Increased size */}
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get Industry Relevant Certificate
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Upon successful completion of our courses, you'll receive a
              prestigious certificate that validates your skills and knowledge in
              cybersecurity. Our certificates are valued by employers across the
              globe and can significantly boost your career prospects.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon; // Added this line for type safety with React.ElementType
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }
                    }
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <motion.div
                      className="bg-white/20 rounded-lg p-2 flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon className="h-6 w-6 text-yellow-400" /> {/* Used the Icon component */}
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{benefit.title}</h3>
                      <p className="text-blue-100">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Enroll Now
            </motion.a>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50, rotateY: -20 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, rotateY: 0 }
                : { opacity: 0, x: 50, rotateY: -20 }
            }
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20 shadow-2xl"
              whileHover={{ scale: 1.02, rotateY: 2 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gradient-to-br from-white to-gray-100 rounded-2xl p-8 text-gray-900">
                <div className="flex items-center justify-between mb-8">
                  <img
                    src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgMTAyWcLA1v-12B7LaUlPTXd6x9u6_TMqE6I_fuzRglv1D9vKhEZGi8kpJy7_2A4spT3ZXKhRS7AMK_mHKj865QnDKT_bf7mmmpgV-5xFWFE4O7EtbMx4pa29NznnWoPRIbrC737B7JMbPrFR_ZhoFX-PZPFsmLZRhY-fx1dBkxd28GYncwjr8X0wc8bH7/s370/Screenshot_2025-10-07_170427-removebg-preview.png"
                    alt="ShikhoTech Academy"
                    className="h-20" // Increased height of the logo
                  />
                  <Award className="h-16 w-16 text-blue-600" /> {/* Increased size */}
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-blue-600 mb-2">
                    Certificate of Completion
                  </h3>
                  <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto mb-6"></div>
                  <p className="text-lg mb-2">This certifies that</p>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">
                    [Student Name]
                  </h4>
                  <p className="text-gray-600 mb-2">
                    has successfully completed the
                  </p>
                  <h5 className="text-xl font-bold text-blue-600 mb-6">
                    Cybersecurity Master Program
                  </h5>
                </div>

                <div className="flex justify-between items-end border-t-2 border-gray-200 pt-6">
                  <div className="text-center">
                    <div className="h-px w-24 bg-gray-400 mb-2"></div>
                    <p className="text-sm text-gray-600">Date</p>
                  </div>
                  <div className="text-center">
                    <div className="h-px w-32 bg-gray-400 mb-2"></div>
                    <p className="text-sm text-gray-600">Authorized Signature</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-6 -right-6 bg-yellow-400 text-gray-900 rounded-full p-8 shadow-xl" // Increased padding
              initial={{ scale: 0, rotate: -180 }}
              animate={
                isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }
              }
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.1, rotate: 360 }}
            >
              <Trophy className="h-10 w-10" /> {/* Increased size */}
            </motion.div>

            <motion.div
              className="absolute -bottom-8 -left-8 bg-white text-blue-600 rounded-2xl p-8 shadow-xl" // Increased padding and adjusted position
              initial={{ scale: 0, y: 20 }}
              animate={isInView ? { scale: 1, y: 0 } : { scale: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-4xl font-bold">100%</div> {/* Increased font size */}
              <div className="text-lg font-semibold">Verified</div> {/* Increased font size */}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}