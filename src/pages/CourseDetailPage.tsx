import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Award, BarChart, CheckCircle, BookOpen, Users, ArrowLeft } from 'lucide-react';

const courseDetails = {
  'ceh-v13': {
    title: 'Certified Ethical Hacker v13',
    subtitle: 'Master the art of ethical hacking and cybersecurity',
    level: 'Advanced',
    badge: 'All-included',
    duration: '12 weeks',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200',
    overview: 'The Certified Ethical Hacker (CEH) v13 certification is the most advanced ethical hacking course available. This comprehensive program covers the latest hacking techniques, tools, and methodologies used by hackers and information security professionals to lawfully penetrate organizations.',
    whatYouLearn: [
      'Footprinting and reconnaissance techniques',
      'Scanning networks and enumeration',
      'System hacking and privilege escalation',
      'Malware threats and analysis',
      'Sniffing and social engineering',
      'Denial of Service (DoS) attacks',
      'Session hijacking techniques',
      'Web application hacking',
      'SQL injection and XSS attacks',
      'Wireless network hacking',
      'Mobile platform security',
      'Cloud computing security',
      'Cryptography fundamentals',
      'Penetration testing methodologies',
    ],
    syllabus: [
      {
        module: 'Module 1-2',
        title: 'Introduction & Footprinting',
        topics: ['Information Security Overview', 'Reconnaissance Techniques', 'OSINT Tools', 'Search Engine Footprinting'],
      },
      {
        module: 'Module 3-4',
        title: 'Scanning & Enumeration',
        topics: ['Network Scanning', 'Port Scanning', 'Vulnerability Scanning', 'NetBIOS Enumeration'],
      },
      {
        module: 'Module 5-6',
        title: 'System Hacking',
        topics: ['Password Cracking', 'Privilege Escalation', 'Steganography', 'Covering Tracks'],
      },
      {
        module: 'Module 7-8',
        title: 'Malware & Sniffing',
        topics: ['Malware Analysis', 'Trojan Attacks', 'Packet Sniffing', 'ARP Poisoning'],
      },
      {
        module: 'Module 9-10',
        title: 'Web & Wireless Hacking',
        topics: ['Web App Vulnerabilities', 'SQL Injection', 'Wireless Encryption', 'WPA2 Cracking'],
      },
      {
        module: 'Module 11-12',
        title: 'Advanced Topics',
        topics: ['Cloud Security', 'IoT Hacking', 'Cryptography', 'Penetration Testing'],
      },
    ],
    prerequisites: 'Basic understanding of networking and operating systems',
    certification: 'EC-Council Certified Ethical Hacker (CEH) v13',
    projects: [
      'Real-world penetration testing on virtual environments',
      'Web application security assessment',
      'Network security audit and reporting',
    ],
  },
  'cpt': {
    title: 'Certified Penetration Tester',
    subtitle: 'Professional penetration testing certification',
    level: 'Advanced',
    badge: 'Professional',
    duration: '10 weeks',
    image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=1200',
    overview: 'The Certified Penetration Tester (CPT) course provides comprehensive training in penetration testing methodologies, tools, and techniques. Learn to identify vulnerabilities, exploit systems ethically, and provide detailed security assessments.',
    whatYouLearn: [
      'Penetration testing methodologies',
      'Advanced reconnaissance techniques',
      'Vulnerability assessment and analysis',
      'Exploitation frameworks (Metasploit)',
      'Post-exploitation techniques',
      'Privilege escalation methods',
      'Network penetration testing',
      'Web application penetration testing',
      'Report writing and documentation',
      'Client communication skills',
      'Remediation recommendations',
      'Legal and ethical considerations',
    ],
    syllabus: [
      {
        module: 'Week 1-2',
        title: 'Penetration Testing Fundamentals',
        topics: ['Testing Methodologies', 'Legal Framework', 'Scoping', 'Rules of Engagement'],
      },
      {
        module: 'Week 3-4',
        title: 'Information Gathering',
        topics: ['OSINT Techniques', 'Active Reconnaissance', 'Network Mapping', 'Service Enumeration'],
      },
      {
        module: 'Week 5-6',
        title: 'Vulnerability Analysis & Exploitation',
        topics: ['Vulnerability Scanning', 'Metasploit Framework', 'Custom Exploits', 'Buffer Overflows'],
      },
      {
        module: 'Week 7-8',
        title: 'Post-Exploitation',
        topics: ['Maintaining Access', 'Data Exfiltration', 'Pivoting', 'Clearing Tracks'],
      },
      {
        module: 'Week 9-10',
        title: 'Reporting & Advanced Topics',
        topics: ['Report Writing', 'Executive Summaries', 'Advanced Techniques', 'Final Project'],
      },
    ],
    prerequisites: 'Strong networking knowledge and Linux command line experience',
    certification: 'Certified Penetration Tester (CPT)',
    projects: [
      'Full-scale penetration test on enterprise network',
      'Comprehensive security assessment report',
      'Client presentation and remediation planning',
    ],
  },
  'capt': {
    title: 'Certified Android Penetration Tester',
    subtitle: 'Specialized Android security testing',
    level: 'Intermediate',
    badge: 'CAPT',
    duration: '8 weeks',
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1200',
    overview: 'The Certified Android Penetration Tester (CAPT) course focuses on mobile security testing specific to Android platforms. Learn to identify and exploit vulnerabilities in Android applications and secure mobile environments.',
    whatYouLearn: [
      'Android architecture and security model',
      'Android application components',
      'APK analysis and reverse engineering',
      'Dynamic and static analysis',
      'Common Android vulnerabilities',
      'Insecure data storage',
      'Insecure communication',
      'Android malware analysis',
      'Mobile penetration testing tools',
      'Security best practices',
      'Mobile threat landscape',
    ],
    syllabus: [
      {
        module: 'Week 1-2',
        title: 'Android Fundamentals',
        topics: ['Android Architecture', 'Security Model', 'App Components', 'Development Basics'],
      },
      {
        module: 'Week 3-4',
        title: 'Static Analysis',
        topics: ['APK Structure', 'Reverse Engineering', 'Code Analysis', 'Manifest Analysis'],
      },
      {
        module: 'Week 5-6',
        title: 'Dynamic Analysis & Exploitation',
        topics: ['Runtime Analysis', 'Hooking Techniques', 'Vulnerability Exploitation', 'Data Interception'],
      },
      {
        module: 'Week 7-8',
        title: 'Advanced Topics & Project',
        topics: ['Malware Analysis', 'Secure Coding', 'Testing Automation', 'Capstone Project'],
      },
    ],
    prerequisites: 'Basic programming knowledge and understanding of mobile applications',
    certification: 'Certified Android Penetration Tester (CAPT)',
    projects: [
      'Android application security assessment',
      'Vulnerability discovery and exploitation',
      'Security testing report and remediation guide',
    ],
  },
  'cwpt': {
    title: 'Certified Web Penetration Tester',
    subtitle: 'Master web application security testing',
    level: 'Intermediate',
    badge: 'CWPT',
    duration: '8 weeks',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200',
    overview: 'The Certified Web Penetration Tester (CWPT) course provides specialized training in web application security testing. Learn to identify and exploit common web vulnerabilities following OWASP standards.',
    whatYouLearn: [
      'Web application architecture',
      'OWASP Top 10 vulnerabilities',
      'SQL injection techniques',
      'Cross-site scripting (XSS)',
      'Cross-site request forgery (CSRF)',
      'Authentication and session management',
      'Access control vulnerabilities',
      'Server-side request forgery (SSRF)',
      'File upload vulnerabilities',
      'Business logic flaws',
      'Web application testing tools',
      'Burp Suite mastery',
    ],
    syllabus: [
      {
        module: 'Week 1-2',
        title: 'Web Application Fundamentals',
        topics: ['HTTP Protocol', 'Web Technologies', 'Client-Server Architecture', 'Testing Methodology'],
      },
      {
        module: 'Week 3-4',
        title: 'OWASP Top 10 Part 1',
        topics: ['Injection Attacks', 'Broken Authentication', 'Sensitive Data Exposure', 'XML External Entities'],
      },
      {
        module: 'Week 5-6',
        title: 'OWASP Top 10 Part 2',
        topics: ['Access Control', 'Security Misconfiguration', 'XSS', 'Insecure Deserialization'],
      },
      {
        module: 'Week 7-8',
        title: 'Advanced Testing & Project',
        topics: ['API Security', 'Business Logic', 'Advanced Tools', 'Final Assessment'],
      },
    ],
    prerequisites: 'Basic web development knowledge and HTML/CSS/JavaScript understanding',
    certification: 'Certified Web Penetration Tester (CWPT)',
    projects: [
      'Complete web application security assessment',
      'Vulnerability exploitation and proof of concept',
      'Professional security testing report',
    ],
  },
};

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courseDetails[courseId as keyof typeof courseDetails];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <button
            onClick={() => navigate('/courses')}
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 bg-gradient-to-r from-blue-900 to-blue-700 overflow-hidden"
      >
        <img
          src={course.image}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-700/90"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <motion.button
            onClick={() => navigate('/courses')}
            className="inline-flex items-center space-x-2 text-white mb-6 hover:text-blue-200 transition"
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Courses</span>
          </motion.button>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center space-x-3 mb-4">
              <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-bold">
                {course.badge}
              </span>
              <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                {course.level}
              </span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">{course.title}</h1>
            <p className="text-xl text-blue-100 mb-6">{course.subtitle}</p>
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BarChart className="h-5 w-5" />
                <span>{course.level} Level</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Certification Included</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed">{course.overview}</p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {course.whatYouLearn.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Syllabus</h2>
              <div className="space-y-4">
                {course.syllabus.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-sm font-semibold text-blue-600">{section.module}</span>
                        <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
                      </div>
                      <BookOpen className="h-6 w-6 text-blue-500" />
                    </div>
                    <ul className="space-y-2">
                      {section.topics.map((topic, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Capstone Projects</h2>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-lg p-8">
                <ul className="space-y-4">
                  {course.projects.map((project, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Award className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-lg">{project}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="sticky top-24 bg-white rounded-2xl shadow-2xl p-8 border-2 border-blue-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Course Details</h3>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <Clock className="h-5 w-5" />
                    <span className="font-semibold">Duration</span>
                  </div>
                  <p className="text-gray-900 ml-7">{course.duration}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <BarChart className="h-5 w-5" />
                    <span className="font-semibold">Level</span>
                  </div>
                  <p className="text-gray-900 ml-7">{course.level}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <Award className="h-5 w-5" />
                    <span className="font-semibold">Certification</span>
                  </div>
                  <p className="text-gray-900 ml-7">{course.certification}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <BookOpen className="h-5 w-5" />
                    <span className="font-semibold">Prerequisites</span>
                  </div>
                  <p className="text-gray-900 ml-7">{course.prerequisites}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <Users className="h-5 w-5" />
                    <span className="font-semibold">Mode</span>
                  </div>
                  <p className="text-gray-900 ml-7">Online & Offline</p>
                </div>
              </div>

              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Enroll Now
              </motion.a>

              <p className="text-center text-gray-500 text-sm mt-4">
                100% Placement Assistance
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
