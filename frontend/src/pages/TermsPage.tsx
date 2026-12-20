import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const TermsPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'Terms of Service',
      lastUpdated: 'Last updated: January 2024',
      sections: [
        {
          heading: '1. Acceptance of Terms',
          content: 'By accessing and using Sentinel SOC, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.'
        },
        {
          heading: '2. Use License',
          content: 'Permission is granted to temporarily download one copy of the materials (information or software) on Sentinel SOC for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose or for any public display; attempt to decompile or reverse engineer any software contained on Sentinel SOC; remove any copyright or other proprietary notations from the materials.'
        },
        {
          heading: '3. Disclaimer',
          content: 'The materials on Sentinel SOC are provided on an "as is" basis. Sentinel SOC makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.'
        },
        {
          heading: '4. Limitations',
          content: 'In no event shall Sentinel SOC or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Sentinel SOC.'
        },
        {
          heading: '5. Accuracy of Materials',
          content: 'The materials appearing on Sentinel SOC could include technical, typographical, or photographic errors. Sentinel SOC does not warrant that any of the materials on our website are accurate, complete, or current. We may make changes to the materials contained on our website at any time without notice.'
        },
        {
          heading: '6. Links',
          content: 'Sentinel SOC has not reviewed all of the sites linked to our website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any such linked website is at the user\'s own risk.'
        },
        {
          heading: '7. Modifications',
          content: 'Sentinel SOC may revise these terms of service for our website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.'
        },
        {
          heading: '8. Governing Law',
          content: 'These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which Sentinel SOC operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.'
        }
      ]
    },
    am: {
      title: 'የአገልግሎት ውሎች',
      lastUpdated: 'ለመጨረሻ ጊዜ ተዘምኖ: ጃንዋሪ 2024',
      sections: [
        { heading: '1. ውሎችን መቀበል', content: 'Sentinel SOC ን በመድረስ እና በመጠቀም፣ እና በዚህ ስምምነት ውሎች እና 條款ዎን ተቀባይነት ይኖረዋል።' },
        { heading: '2. የመጠቀሚያ ライセンス', content: 'Sentinel SOC ላይ ነባር ቁሶች (መረጃ ወይም ሶፍትዌር) ሪሞትly ለማውርደት ወቅታዊ ሕግ ያለበትን ሕግ መቀበል ተፈቅዶ ነው።' },
        { heading: '3. ተጠቃሚ የእንዳይሆን', content: 'Sentinel SOC ላይ ያሉ ቁሳቁሞች በ"ያለበት ሁኔታ" ላይ ተሰጥተዋል। Sentinel SOC ምንም ዓይነት ዋስትና አይሰጥም።' },
        { heading: '4. ወሰን', content: 'Sentinel SOC ወይም አቅርቦቱ ምንም አንድ ቦታ (ሕክምና፣ ቅሬታ ወይም የገቢ ብክላ ጨምሮ) ሊሆን ይችላል።' },
        { heading: '5. ቁሳቁሞች ትክክለኛነት', content: 'Sentinel SOC ላይ ያሉ ቁሳቁሞች ቴክኒካዊ፣ ተመህዋዊ ወይም ፎቶግራፍ ስህተቶችን ሊያካትት ይችላል።' },
        { heading: '6. ማገናኛ', content: 'Sentinel SOC ወደ ቦታ ሙላት ላይ የገናኝ የወንጀል ኢንሳይክሎፔዲያ ተገልገለ ሕግ ሪሳ ሳይሆን ታድሟልበት።' },
        { heading: '7. ለውጦች', content: 'Sentinel SOC ያለ ማስታወቂያ ወደ ደገና ተተወኛ ሊሆን ይችላል።' },
        { heading: '8. ሕጉ መሪ ሰኞ', content: 'ቢሚ ስምምነት እና ሕግ Sentinel SOC በሚሰሩበት ስልጣን ሕግ ተገስጸ ትቢ ወደ ከሆነ ሕጋዊ ስልጣን ክርክር ታገናዥ።' }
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

        {/* Contact Section */}
        <div className={`mt-16 p-6 rounded-lg ${isDark ? 'bg-gradient-to-r from-green-900/40 to-green-800/30 border border-green-600/50' : 'bg-gradient-to-r from-blue-100 to-blue-200 border border-blue-300'}`}>
          <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {language === 'en' ? 'Questions?' : 'ጥያቄ አላቸው?'}
          </h3>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {language === 'en'
              ? 'If you have any questions about our Terms of Service, please contact us at legal@sentinelsoc.com'
              : 'ስለ ሥራ ውሎች ምንም አንድ ጥያቄ ካለበዎት፣ እባክህ legal@sentinelsoc.com ይገናኙ'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
