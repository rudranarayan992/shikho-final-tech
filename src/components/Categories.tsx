import { Code, Palette, LineChart, Megaphone, Camera, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const categories = [
  {
    name: 'Acunetix',
    icon: Code,
    count: 45,
    color: 'from-blue-500 to-blue-600',
    image: 'https://drop.org.in/wp-content/uploads/2025/08/fcff7b.png',
  },
  {
    name: 'Spynote',
    icon: Palette,
    count: 32,
    color: 'from-rose-500 to-rose-600',
    image: 'https://drop.org.in/wp-content/uploads/2025/08/ff8f91.png',
  },
  {
    name: 'Metasploit',
    icon: LineChart,
    count: 28,
    color: 'from-green-500 to-green-600',
    image: 'https://drop.org.in/wp-content/uploads/2025/09/7ed0ff-1.png',
  },
  {
    name: 'Sqlmap',
    icon: Megaphone,
    count: 24,
    color: 'from-orange-500 to-orange-600',
    image: 'https://drop.org.in/wp-content/uploads/2025/09/b691ff-1.png',
  },
  {
    name: 'Cyber Laws',
    icon: Camera,
    count: 18,
    color: 'from-amber-500 to-amber-600',
    image: 'https://images.pexels.com/photos/821749/pexels-photo-821749.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'AI & ML',
    icon: Brain,
    count: 35,
    color: 'from-teal-500 to-teal-600',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Categories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-white pattern-squares">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Course Categories</h2>
          <p className="text-xl text-gray-600">Choose from our wide range of professional courses</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }
              }
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80 group-hover:opacity-90 transition`}></div>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <motion.div
                  className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon className="h-8 w-8" />
                </motion.div>
                <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count} Courses</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
