import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Ritam Chatterjee',
    location: 'Kolkata',
    rating: 5,
    text: 'The Pentesting Course at ShikhoTech Academy is a gamechanger! It takes you deep into the world of ethical hacking and gives you hands-on experience with real-world scenarios.',
    course: 'Penetration Testing Course',
  },
  {
    id: 2,
    name: 'Anonymous Student',
    location: 'Kolkata',
    rating: 5,
    text: 'The Diploma in Cybersecurity training quality is good, no doubt. The best thing I have seen here is the good support as everything is ongoing online. Everything is good here.',
    course: 'Diploma in Cybersecurity',
  },
  {
    id: 3,
    name: 'Satisfied Learner',
    location: 'West Bengal',
    rating: 5,
    text: 'This is a very good technical academy. I have signed up for the Diploma in Cybersecurity course. All the trainers are very knowledgeable in their domain and are very friendly. They send all the video tutorials after each class. I recommend that all interested persons should join the courses provided by ShikhoTech Academy.',
    course: 'Diploma in Cybersecurity',
  },
];

export default function TrustedByLearners() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-yellow-100 px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 text-yellow-500 fill-yellow-500" />
            ))}
          </motion.div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Learners Around the World
          </h2>
          <p className="text-xl text-gray-600">
            Real experiences from our successful students
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, rotateY: 0 }
                  : { opacity: 0, y: 50, rotateY: -15 }
              }
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: 'easeOut',
              }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-blue-100"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={
                  isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }
                }
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                className="mb-4"
              >
                <Quote className="h-10 w-10 text-blue-600" />
              </motion.div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1, rotate: 0 }
                        : { opacity: 0, scale: 0, rotate: -180 }
                    }
                    transition={{
                      duration: 0.4,
                      delay: index * 0.2 + 0.5 + i * 0.1,
                    }}
                  >
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  </motion.div>
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
                <p className="text-sm text-blue-600 font-semibold mt-1">
                  {testimonial.course}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-center text-white"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold mb-4">
            Join Thousands of Successful Learners
          </h3>
          <p className="text-xl text-blue-100 mb-6">
            Start your cybersecurity journey today and become part of our success stories
          </p>
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Enroll Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
