import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const PrivacyPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: January 2024',
      sections: [
        {
          heading: '1. Introduction',
          content: 'Sentinel SOC ("we" or "us" or "our") operates the website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our website and the choices you have associated with that data.'
        },
        {
          heading: '2. Information Collection and Use',
          content: 'We collect several different types of information for various purposes to provide and improve our service to you. Types of data collected include: Personal Data (such as email address, name, phone number); Usage Data (such as browser type, IP address, pages visited); and Location Data (with your permission).'
        },
        {
          heading: '3. Use of Data',
          content: 'Sentinel SOC uses the collected data for various purposes: to provide and maintain our service; to notify you about changes to our service; to gather analysis or valuable information; and to monitor the usage of our service. We may also use your data for marketing purposes and to send promotional materials.'
        },
        {
          heading: '4. Security of Data',
          content: 'The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.'
        },
        {
          heading: '5. Changes to This Privacy Policy',
          content: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this Privacy Policy.'
        },
        {
          heading: '6. Contact Us',
          content: 'If you have any questions about this Privacy Policy, please contact us by email at privacy@sentinelsoc.com or by visiting our contact page.'
        },
        {
          heading: '7. Cookies',
          content: 'We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
        },
        {
          heading: '8. Third-Party Services',
          content: 'Our service may contain links to third-party sites that are not operated by us. This Privacy Policy applies only to information we collect through our website. We have no responsibility for the practices employed by third-party websites. We encourage you to review their privacy policies before providing any personal information.'
        }
      ]
    },
    am: {
      title: 'የግል መረጃ ፖሊሲ',
      lastUpdated: 'ለመጨረሻ ጊዜ ተዘምኖ: ጃንዋሪ 2024',
      sections: [
        { heading: '1. መግቢያ', content: 'Sentinel SOC ("አንዳንድ ወይም" ወይም "ሰርፍ") ወንዶቤውን ያሉታል።' },
        { heading: '2. መረጃ ስብሰባ እና ሪሰር', content: 'ብዙ የተለያዩ ሳይበ ስብሰባ ማሪህ ስለ ተለየ ሩሞ ስገናኝ ተሰጣ ሊያዋጣ አለበት።' },
        { heading: '3. ዳታ ስግዝ', content: 'Sentinel SOC በሚሰበስበ ዳታ ሊያገናኝ ግቡ: ኃላ ሪስገናኙ; ስለ ምወሪሚ ስለ ሪስገናኙ ስለ ሪስገናኙ።' },
        { heading: '4. ዳታ ደህንነት', content: 'ስብሰባ ወረራ ደህንነት ሊያገናኝ ግቡ አለበት። ሳይበ ስግዝ ሳይበ ሳይበ 100% ደህንነት የለም።' },
        { heading: '5. ስለ ስዝ ፖሊሲ ወሪ', content: 'ሕዝብ ስግዝ ፖሊሲ ሪሰር ሊአጋጋ ወረራ ሰኞግ።' },
        { heading: '6. ወረራ ሪሳ', content: 'ስለ ስዝ ፖሊሲ ምንም ጥያቄ ከነበረበት ሪሳ ያገናኙ privacy@sentinelsoc.com።' },
        { heading: '7. ሪሰር', content: 'ትዝ ሪሰር ወረራ ሪሳ ይሰር።' },
        { heading: '8. ሳይበ ሪሳ ሪሳ', content: 'ሰርፍ ሪሳ ሪሰር ሊያገናኝ ግቡ ሪሳ ሪሳ።' }
      ]
    }
  };

  const data = language === 'en' ? content.en : content.am;

  return (
    <div className={`${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Header */}
        <div className="mb-12">
          <h1 className={`text-5xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {data.title}
          </h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {data.lastUpdated}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {data.sections.map((section, index) => (
            <div
              key={index}
              className={`${isDark ? 'bg-green-950/30 border-green-700/50' : 'bg-blue-50 border-blue-200'} border rounded-lg p-6 hover:border-green-500/30 transition-all`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-green-400' : 'text-blue-600'}`}>
                {section.heading}
              </h2>
              <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className={`mt-16 p-6 rounded-lg border-l-4 ${isDark ? 'bg-green-900/30 border-green-600 border-b border-green-700/50 border-r border-green-700/50' : 'bg-blue-50 border-blue-600'}`}>
          <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-green-400' : 'text-blue-600'}`}>
            {language === 'en' ? '⚠️ Important Notice' : '⚠️ አስፈላጊ ማስታወቂያ'}
          </h3>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {language === 'en'
              ? 'By using Sentinel SOC, you acknowledge that you have read and understood this Privacy Policy and consent to our collection and use of your information as described herein.'
              : 'Sentinel SOC በመጠቀም፣ ይህን ግል መረጃ ፖሊሲ አንብበዋል ተረዳዋል እና ስብሰባ ወረራ ሪሳ ሪሳ።'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
