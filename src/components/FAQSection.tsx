import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const faqs = [
  {
    question: 'Is this program suitable for those who are new in the field of cybersecurity?',
    answer:
      'Yes! Our programs are designed for all skill levels, from complete beginners to advanced professionals. We start with foundational concepts and progress systematically.',
  },
  {
    question: 'What is the cost of the programs?',
    answer:
      'Program costs vary by course duration and level. We offer flexible payment plans and discounts. Contact us or fill the enrollment form for detailed pricing.',
  },
  {
    question: 'Can I expect doubt-clearing sessions?',
    answer:
      'Yes, we provide regular doubt-clearing sessions with expert instructors during live classes, dedicated Q&A sessions, and through our online learning platform.',
  },
  {
    question: 'Would I get the scope to work on projects?',
    answer:
      'Absolutely! All courses include industry-relevant capstone projects that provide hands-on experience and help build a strong portfolio.',
  },
  {
    question: 'Would I receive internship opportunities and placement support?',
    answer:
      'Yes, we provide 100% placement assistance with curated placement partners. We conduct mock interviews and communication classes. Internships are available based on performance.',
  },
  {
    question: 'What type of certificates would I receive?',
    answer:
      'A Course Completion Certificate is awarded from DataSpace Academy, along with other global certifications as per the course opted for. You will receive a Certificate of Internship if you join our internship sessions.',
  },
];

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="py-20 bg-white pattern-dots">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Any Doubts? Let's Clear
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to commonly asked questions
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-gray-900 text-lg pr-4">
                  Q{index + 1}. {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  {openIndex === index ? (
                    <Minus className="h-6 w-6 text-blue-600" />
                  ) : (
                    <Plus className="h-6 w-6 text-gray-400" />
                  )}
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
