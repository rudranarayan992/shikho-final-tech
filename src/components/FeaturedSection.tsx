import { Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function FeaturedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full mb-6 shadow-lg"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <Award className="h-6 w-6" />
              <span className="font-bold text-lg">We got featured!</span>
            </motion.div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              An Award-Winning Ed-Tech Platform
            </h2>

            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                <strong>DataSpace Academy</strong> offers multi-level certification courses in
                popular career domains. We are based out of Kolkata.
              </p>

              <p>
                Our industry-leading courses feature an advanced curriculum that has been
                framed as per the latest industry standards. One of the major factors that
                separate us from the rest is that we not only offer theoretical training but
                also the opportunity to develop practical skills through our capstone projects.
              </p>

              <p>
                DataSpace Academy further extends placement assistance to help the students
                find a solid footing in the job market.
              </p>
            </div>

            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold shadow-xl text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Join us Now
            </motion.a>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Award-winning platform"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
            </motion.div>

            <motion.div
              className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 shadow-2xl text-white"
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <TrendingUp className="h-10 w-10 mb-2" />
              <div className="text-3xl font-bold">5000+</div>
              <div className="text-sm opacity-90">Success Stories</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
