import { Award, Users, BookOpen, TrendingUp, Target, Shield, Lightbulb, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import CounterAnimation from '../components/CounterAnimation';

const features = [
  {
    icon: Award,
    title: 'Expert Instructors',
    description: 'Learn from industry professionals with years of real-world cybersecurity experience',
  },
  {
    icon: Users,
    title: 'Active Community',
    description: 'Join thousands of students and professionals learning together',
  },
  {
    icon: BookOpen,
    title: 'Quality Content',
    description: 'Access comprehensive and up-to-date course materials',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Get certified and boost your professional career in cybersecurity',
  },
  {
    icon: Shield,
    title: 'Hands-On Labs',
    description: 'Practice in real-world scenarios with our advanced lab environments',
  },
  {
    icon: Globe,
    title: 'Global Recognition',
    description: 'Our certifications are recognized by leading organizations worldwide',
  },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To empower individuals and organizations with cutting-edge cybersecurity knowledge and skills to protect the digital world.',
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    description: 'To be the leading cybersecurity education platform, creating a safer digital future through excellence in training.',
  },
];

const stats = [
  { number: '5000+', label: 'Students Trained' },
  { number: '15+', label: 'Years Experience' },
  { number: '50+', label: 'Expert Instructors' },
  { number: '95%', label: 'Success Rate' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pattern-grid">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">About ShikhoTech Academy</h1>
          <p className="text-xl text-blue-100">
            Leading the way in cybersecurity education and professional development
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              ShikhoTech Academy is a premier cybersecurity education institution dedicated to providing world-class training to aspiring and experienced security professionals. Founded by industry veterans, we bring real-world experience into every course we offer.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our comprehensive programs are designed to equip students with practical skills and industry-recognized certifications that open doors to exciting career opportunities in the rapidly growing field of cybersecurity.
            </p>
            <p className="text-lg text-gray-600">
              With a focus on hands-on learning, cutting-edge curriculum, and personalized mentorship, we ensure our students are job-ready and equipped to tackle the cybersecurity challenges of tomorrow.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Learning environment"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        <div className="bg-blue-50 rounded-3xl p-12 mb-20">
          <div className="grid md:grid-cols-4 gap-8">
            <CounterAnimation end={5000} suffix="+" label="Students Trained" />
            <CounterAnimation end={15} suffix="+" label="Years Experience" />
            <CounterAnimation end={50} suffix="+" label="Expert Instructors" />
            <CounterAnimation end={95} suffix="%" label="Success Rate" />
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Our Mission & Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100">
                <div className="bg-blue-600 rounded-xl p-4 inline-block mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="bg-blue-100 rounded-2xl p-6 inline-block mb-4">
                  <feature.icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
