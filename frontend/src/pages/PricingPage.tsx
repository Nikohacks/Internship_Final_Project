import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, Building2, Crown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

export default function PricingPage() {
  const { isDark } = useTheme()
  const { language } = useLanguage()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly')

  const plans = [
    {
      name: 'Starter',
      nameAm: 'መጀመሪያ',
      icon: Zap,
      priceMonthly: 5000,
      priceAnnually: 50000,
      description: 'Perfect for small teams getting started with security monitoring',
      descriptionAm: 'ከደህንነት ክትትል ጋር ለመጀመር ለትናንሽ ቡድኖች ፍጹም',
      features: [
        'Up to 5 users',
        '1,000 alerts/month',
        'Basic analytics',
        'Email support',
        '7-day data retention',
      ],
      featuresAm: [
        'እስከ 5 ተጠቃሚዎች',
        '1,000 ማስጠንቀቂያዎች/ወር',
        'መሰረታዊ ትንታኔዎች',
        'የኢሜል ድጋፍ',
        '7-ቀን ውሂብ ማቆየት',
      ],
      color: 'from-green-400 to-green-500',
      popular: false,
    },
    {
      name: 'Professional',
      nameAm: 'ፕሮፌሽናል',
      icon: Building2,
      priceMonthly: 15000,
      priceAnnually: 150000,
      description: 'Advanced features for growing security operations teams',
      descriptionAm: 'ለማደግ ላሉ የደህንነት ስራዎች ቡድኖች የላቁ ባህሪያት',
      features: [
        'Up to 20 users',
        '10,000 alerts/month',
        'Advanced analytics & reporting',
        'Priority support (24/7)',
        '30-day data retention',
        'Custom integrations',
      ],
      featuresAm: [
        'እስከ 20 ተጠቃሚዎች',
        '10,000 ማስጠንቀቂያዎች/ወር',
        'የላቁ ትንታኔዎች እና ሪፖርት',
        'ቅድሚያ ድጋፍ (24/7)',
        '30-ቀን ውሂብ ማቆየት',
        'ብጁ ውህደቶች',
      ],
      color: 'from-green-400 to-green-500',
      popular: true,
    },
    {
      name: 'Enterprise',
      nameAm: 'ድርጅት',
      icon: Crown,
      priceMonthly: null,
      priceAnnually: null,
      description: 'Custom solutions for large-scale enterprises',
      descriptionAm: 'ለትላልቅ ድርጅቶች ብጁ መፍትሄዎች',
      features: [
        'Unlimited users',
        'Unlimited alerts',
        'AI-powered threat detection',
        'Dedicated support team',
        'Unlimited data retention',
        'Full API access',
        'Custom deployment options',
      ],
      featuresAm: [
        'ያልተወሰነ ተጠቃሚዎች',
        'ያልተወሰነ ማስጠንቀቂያዎች',
        'AI-ተጠናቀቁ ወረራ ገለጻ',
        'ተወሰነ ድጋፍ ቡድን',
        'ያልተወሰነ ውሂብ ማቆየት',
        'ሙሉ API መድረስ',
        'ብጁ ምርጫ አማራጮች',
      ],
      color: 'from-green-400 to-green-500',
      popular: false,
    },
  ]

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Header Section */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/30' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Flexible Pricing' : 'ተለዋዋጭ ዋጋ'}
            </h1>
            <p className={`text-xl max-w-2xl mx-auto mb-12 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {language === 'en'
                ? 'Choose the perfect plan for your security operations team'
                : 'ለደህንነት ስራዎች ቡድንዎ ትክክለኛ योजना ይምረጡ'}
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                    : isDark
                    ? 'bg-green-900/30 text-gray-300 hover:bg-green-900/50'
                    : 'bg-blue-100 text-gray-700 hover:bg-blue-200'
                }`}
              >
                {language === 'en' ? 'Monthly' : 'ወርሃዊ'}
              </button>
              <button
                onClick={() => setBillingCycle('annually')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  billingCycle === 'annually'
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                    : isDark
                    ? 'bg-green-900/30 text-gray-300 hover:bg-green-900/50'
                    : 'bg-blue-100 text-gray-700 hover:bg-blue-200'
                }`}
              >
                {language === 'en' ? 'Annually' : 'ዓመታዊ'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, idx) => {
              const Icon = plan.icon
              const isPopular = plan.popular
              const planName = language === 'en' ? plan.name : plan.nameAm
              const planDesc = language === 'en' ? plan.description : plan.descriptionAm
              const planFeatures = language === 'en' ? plan.features : plan.featuresAm

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className={`rounded-2xl overflow-hidden transition-all ${
                    isPopular
                      ? isDark
                        ? 'ring-2 ring-green-500 shadow-2xl shadow-green-500/50 scale-105'
                        : 'ring-2 ring-blue-400 shadow-2xl shadow-blue-400/50 scale-105'
                      : isDark
                      ? 'bg-green-950/30 border border-green-700/50 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/30'
                      : 'bg-blue-50 border border-blue-200 hover:border-blue-400 hover:shadow-lg'
                  }`}
                >
                  {/* Header */}
                  <div className={`p-8 ${isDark ? 'bg-green-900/30' : 'bg-blue-100'}`}>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${plan.color} p-3 mb-4 shadow-lg ${isDark ? 'shadow-green-500/50' : ''}`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {planName}
                    </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{planDesc}</p>
                  </div>

                  {/* Pricing */}
                  <div className={`px-8 py-6 ${isDark ? 'bg-black' : 'bg-white'}`}>
                    {plan.priceMonthly ? (
                      <div className="space-y-2">
                        <div className={`text-4xl font-bold ${isDark ? 'text-green-400' : 'text-blue-600'}`}>
                          {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnually}
                        </div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {language === 'en'
                            ? billingCycle === 'monthly'
                              ? 'per month'
                              : 'per year'
                            : billingCycle === 'monthly'
                            ? 'ወር እያንዳንዱ'
                            : 'በዓመት'}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {language === 'en' ? 'Custom Pricing' : 'ብጁ ዋጋ'}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {language === 'en' ? 'Contact us for details' : 'ለዝርዝር ያግኙን'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <div className={`px-8 py-4 ${isDark ? 'bg-green-900/20' : 'bg-blue-100'}`}>
                    <button
                      className={`w-full px-6 py-3 rounded-lg font-semibold transition-all ${
                        isPopular
                          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                          : isDark
                          ? 'bg-green-900/50 text-white hover:bg-green-900/70'
                          : 'bg-blue-200 text-gray-900 hover:bg-blue-300'
                      }`}
                    >
                      {language === 'en' ? 'Get Started' : 'ተጀምር'}
                    </button>
                  </div>

                  {/* Features */}
                  <div className={`px-8 py-8 border-t ${isDark ? 'bg-black border-green-700/50' : 'bg-white border-blue-200'}`}>
                    <ul className="space-y-4">
                      {planFeatures.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 ${isDark ? 'text-green-400' : 'text-blue-600'} flex-shrink-0 mt-0.5`} />
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/30' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Frequently Asked Questions' : 'በተደጋጋሚ ሚስተወሰድ ጥያቄዎች'}
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: language === 'en' ? 'Can I change plans?' : 'ምክንያትን መቀየር እችላለሁ?',
                a: language === 'en'
                  ? 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.'
                  : 'አዎ፣ ምክንያቴን በማንኛውም ጊዜ ማሻሻል ወይም ማቅለል ይችላሉ።'
              },
              {
                q: language === 'en' ? 'Is there a free trial?' : 'ነጻ ሙከራ አለ?',
                a: language === 'en'
                  ? 'Yes, all plans come with a 14-day free trial. No credit card required to get started.'
                  : 'አዎ፣ ሁሉም ምክንያቶች 14 ቀን ነጻ ሙከራ ይመጣሉ።'
              },
              {
                q: language === 'en' ? 'What support do you offer?' : 'ምን ዓይነት ድጋፍ ታቀርባለህ?',
                a: language === 'en'
                  ? 'All plans include email support. Professional and Enterprise plans include priority support with faster response times.'
                  : 'ሁሉም ምክንያቶች የኢሜል ድጋፍ ያካትታሉ።'
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-6 rounded-lg border ${
                  isDark
                    ? 'bg-green-900/20 border-green-700/50'
                    : 'bg-white border-blue-200'
                }`}
              >
                <h3 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {item.q}
                </h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`${isDark ? 'bg-gradient-to-br from-green-900/40 to-green-800/30 border-green-600/50' : 'bg-gradient-to-br from-blue-100 to-blue-200 border-blue-300'} backdrop-blur-md rounded-2xl p-12 border text-center`}
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Ready to get started?' : 'ለመጀመር ዝግጁ ነዎ?'}
            </h2>
            <p className={`text-lg mb-8 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {language === 'en'
                ? 'Start your 14-day free trial today. No credit card required.'
                : '14 ቀን ነጻ ሙከራ ዛሬ ጀምር።'}
            </p>
            <button className={`px-10 py-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-lg shadow-xl hover:shadow-2xl hover:shadow-green-500/50 transition-all`}>
              {language === 'en' ? 'Start Free Trial' : 'ነጻ ሙከራ ጀምር'}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
