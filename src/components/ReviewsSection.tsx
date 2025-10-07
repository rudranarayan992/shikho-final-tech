import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const reviews = [
  {
    name: 'Google Reviews',
    rating: 4.9,
    logo: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=200',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Trustpilot Reviews',
    rating: 4.7,
    logo: 'https://images.pexels.com/photos/2528118/pexels-photo-2528118.jpeg?auto=compress&cs=tinysrgb&w=200',
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Justdial Reviews',
    rating: 4.8,
    logo: 'https://images.pexels.com/photos/699459/pexels-photo-699459.jpeg?auto=compress&cs=tinysrgb&w=200',
    color: 'from-orange-500 to-orange-600',
  },
];

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-16 bg-white pattern-squares">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }
              }
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className={`relative overflow-hidden rounded-2xl shadow-xl bg-gradient-to-br ${review.color} p-8 text-white`}
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">{review.name}</h3>
                </div>

                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-5xl font-bold">{review.rating}</span>
                  <div className="flex flex-col">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={
                            isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }
                          }
                          transition={{ duration: 0.4, delay: index * 0.2 + i * 0.1 }}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              i < Math.floor(review.rating)
                                ? 'text-yellow-300 fill-yellow-300'
                                : 'text-white/40'
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>
                    <span className="text-sm opacity-90 mt-1">Rated {review.rating}</span>
                  </div>
                </div>

                <p className="text-white/90 text-sm">
                  Trusted by hundreds of satisfied students
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
