import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const tools = [
  'metasploit',
  'nikto',
  'nmap',
  'hashcat',
  'burp-suite',
  'powershell',
  'netcat',
  'hydra',
  'mimikatz',
  'powersploit',
  'nuclei',
  'arjun',
  'linPEAS',
  'enumforlinux',
  'postman',
  'pacu',
  'cloudgoat',
  'wazuh',
  'snort',
  'fireeye',
  'suricata',
  'splunk',
  'wireshark',
  'nessus',
  'sqlmap',
  'autopsy',
  'android-studio',
  'diskdrill',
  'fileviewpro',
  'hashcalc',
  'md5calc',
  'mobsf',
  'r-drive',
  'winhex',
];

const toolImages: Record<string, string> = {
  'metasploit': 'https://img.icons8.com/color/96/metasploit.png',
  'nikto': 'https://img.icons8.com/color/96/security-checked.png',
  'nmap': 'https://img.icons8.com/color/96/network.png',
  'hashcat': 'https://img.icons8.com/color/96/password.png',
  'burp-suite': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5KttUGtWaobyu40Av9VyKA7fWsvJsg8vmOQ&s',
  'powershell': 'https://img.icons8.com/color/96/powershell.png',
  'netcat': 'https://img.icons8.com/color/96/console.png',
  'hydra': 'https://www.kali.org/tools/hydra/images/hydra-logo.svg',
  'mimikatz': 'https://img.icons8.com/color/96/key.png',
  'powersploit': 'https://img.icons8.com/color/96/command-line.png',
  'nuclei': 'https://img.icons8.com/color/96/cyber-security.png',
  'arjun': 'https://avatars.githubusercontent.com/u/42656424?s=280&v=4',
  'linPEAS': 'https://img.icons8.com/color/96/linux.png',
  'enumforlinux': 'https://www.kali.org/tools/enum4linux/images/enum4linux-logo.svg',
  'postman': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8BiaZa0xc-eTjx-mPHIBABZGrsIr-wSso5w&s',
  'pacu': 'https://img.icons8.com/color/96/amazon-web-services.png',
  'cloudgoat': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQGHFlUoZpKAvgT49WyeOH9Ok8D0xpxOTW8g&s',
  'wazuh': 'https://wazuh.com/uploads/2024/01/platform-overview-cover.png',
  'snort': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Mml46Pb70th8yPfXSCI6lMM7zKhoUjRi2Q&s',
  'fireeye': 'https://img.icons8.com/color/96/firewall.png',
  'suricata': 'https://cdn.prod.website-files.com/64c2362fbaf5db5f0fbefd68/660ecd8374a693c48fc2fedc_Logo-FINAL_Vertical_Color_Whitetext.png',
  'splunk': 'https://miro.medium.com/v2/resize:fit:1400/1*pR1Y45WTGU8oFhIU105N2g.png',
  'wireshark': 'https://www.kali.org/tools/wireshark/images/wireshark-logo.svg',
  'nessus': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqByudzDksNzm47Fohj59DvnJNZDKV8rL05w&s',
  'sqlmap': 'https://img.icons8.com/color/96/sql.png',
  'autopsy': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz6kUIUtXiTSRFsefNkMuw3YfWPPUzk2vpcw&s',
  'android-studio': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuttp_isCbO4DFr4jH61d8BTt9CM1gBs6EXA&s',
  'diskdrill': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC1Q0ZRdMlQFMQa_SCLFTlHjQZHiFwLO0-2Q&s',
  'fileviewpro': 'https://img.icons8.com/color/96/file.png',
  'hashcalc': 'https://img.icons8.com/color/96/calculator.png',
  'md5calc': 'https://img.icons8.com/color/96/checksum.png',
  'mobsf': 'https://img.icons8.com/color/96/mobile-security.png',
  'r-drive': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb7P1B92Li5o48vIxt6jju9xTAhJsayFOfDg&s',
  'winhex': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb7P1B92Li5o48vIxt6jju9xTAhJsayFOfDg&s',
};

export default function ToolsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Tools Covered</h2>
          <p className="text-xl text-gray-600">
            Master the industry's most powerful cybersecurity tools
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{
                duration: 0.4,
                delay: index * 0.03,
                ease: 'easeOut',
              }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="flex flex-col items-center justify-center space-y-2">
                <motion.img
                  src={toolImages[tool]}
                  alt={tool}
                  className="w-16 h-16 object-contain"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                />
                <p className="text-xs font-medium text-gray-700 text-center capitalize group-hover:text-blue-600 transition">
                  {tool.replace(/-/g, ' ')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-blue-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-3">
            Hands-On Training with Real Tools
          </h3>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto">
            Get practical experience with the same tools used by cybersecurity professionals worldwide.
            Our courses provide comprehensive training on each tool through real-world scenarios and labs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}