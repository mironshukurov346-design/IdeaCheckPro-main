'use client'
import React from 'react'

const pricingOptions = [
  {
    title: 'Light Validation',
    price: 'R750',
    description: 'For simple ideas',
    features: ['Demand check', '3 Competitors', 'Basic monetization view', 'Go/No-Go snapshot'],
    buttonText: 'Choose Light',
    accent: false,
  },
  {
    title: 'Full Validation',
    price: 'R2,000',
    description: 'Best option',
    features: [
      'Full validation report',
      'Competitor analysis',
      'Market demand evidence',
      'Monetization review',
      'Risk assessment',
      'Improvement plan',
      '7-day action plan',
      'Go/No-Go verdict',
    ],
    buttonText: 'Choose Full Validation',
    accent: true, // Bu karta har doim aktiv turadi
  },
  {
    title: 'Strategy Call',
    price: 'R750',
    description: 'Add on after report',
    features: [
      '60-minute strategy call',
      'Deep dive on your report',
      'Action plan walkthrough',
      'Next steps guidance',
    ],
    buttonText: 'Add Strategy Call',
    accent: false,
  },
]

export default function Pricing() {
  return (
    <div className="bg-[#f8fafc] font-sans antialiased text-[#1e293b] min-h-screen flex items-center justify-center py-16">
      <div className="w-full max-w-[1240px] mx-auto px-4 md:px-8 box-border">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mb-4 tracking-tight">
            Simple, Transparent Pricing
          </h1>
          <p className="text-[#64748b] text-base md:text-lg font-normal">
            Choose the option that fits your needs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          {pricingOptions.map((option, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl pb-10 flex flex-col items-center text-center h-full overflow-hidden transition-all duration-300 ease-in-out transform cursor-pointer select-none
                ${option.accent 
                  ? 'scale-105 border-2 border-[#d4af37] shadow-[0_10px_30px_rgba(212,175,55,0.25)] z-10' 
                  : 'border-2 border-transparent hover:scale-105 hover:border-2 hover:border-[#d4af37] hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] shadow-sm'
                }
              `}
            >
              {/* Tepadagi Oltin Rangli Qopqoq (Header) - Hover effekti bilan */}
              <div 
                className={`w-full pt-4 pb-3 flex items-center justify-center transition-all duration-300
                  ${option.accent 
                    ? 'bg-[#d4af37] text-gray-900' 
                    : 'bg-transparent text-transparent hover:text-gray-900 '
                  }
                  /* Agar karta aktiv bo'lmasa, butun kartaga hover bo'lganda qopqoq oltin rangga kiradi */
                  ${!option.accent && 'group-hover:bg-[#d4af37]'}
                `}
                style={{
                  // Parent elementda hover bo'lgandagi holatni boshqarish uchun qo'shimcha yordamchi klass vazifasida
                  backgroundColor: option.accent ? '#d4af37' : ''
                }}
              >
                <span className="text-xs font-bold uppercase tracking-wider h-5 flex items-center">
                  {option.accent ? 'Most Popular' : 'Available Option'}
                </span>
              </div>

              {/* Kontent qismi */}
              <div className="px-8 pt-8 flex flex-col items-center flex-grow w-full">
                <h3 className="text-xl font-extrabold mb-3 tracking-tight text-[#1e293b]">
                  {option.title}
                </h3>
                <p className="text-4xl font-extrabold text-[#1e293b] mb-2 leading-none">
                  {option.price}
                </p>
                <p className="text-sm text-[#64748b] font-normal mb-8">
                  {option.description}
                </p>

                {/* Xususiyatlar Ro'yxati */}
                <ul className="space-y-4 text-left w-full mb-10 flex-grow">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm font-medium text-[#475569]">
                      <svg
                        className="w-5 h-5 text-[#22c55e] mr-3 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Harakat Tugmasi */}
                <button
                  className={`w-full py-3.5 px-6 text-sm font-bold rounded-xl shadow-sm tracking-wide transition-all duration-200 cursor-pointer active:scale-95 mt-auto
                    ${option.accent 
                      ? 'bg-[#d4af37] text-gray-900 hover:bg-[#ca8a04]' 
                      : 'bg-[#153a8a] text-white hover:bg-[#1e3a8a]'
                    }
                  `}
                >
                  {option.buttonText}
                </button>
              </div>

              {/* CSS orqali parent divga 'group' bermasdan dynamic hover qopqog'ini ishlatish uchun inline style injection klassi */}
              <style dangerouslySetInnerHTML={{__html: `
                .grid > div:hover .bg-transparent {
                  background-color: #d4af37 !map;
                  color: #111827 !important;
                }
              `}} />
            </div>
          ))}
        </div>

        {/* Pastki Info Banner */}
        <div className="bg-[#e2e8f0] rounded-2xl p-6 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 border border-gray-100 shadow-sm">
            <svg
              className="w-7 h-7 text-[#d4af37]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#1e293b] mb-1">
              48-Hour Turnaround
            </h4>
            <p className="text-sm text-[#475569] font-medium leading-relaxed">
              Your report will be delivered within 48 hours after payment confirmation.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}