import React from 'react';

export const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: 'Submit your idea',
      description: 'Complete the confidential intake form online',
    },
    {
      number: '2',
      title: 'We analyse and research',
      description: 'We review your idea, market, competitors, monetisation, risks, and founder readiness',
    },
    {
      number: '3',
      title: 'Optional clarification call',
      description: 'If needed, we contact you for a short clarification call.',
    },
    {
      number: '4',
      title: 'Receive your report',
      description: 'Your validation report is delivered within 48 hours after payment confirmation.',
    },
    {
      number: '5',
      title: 'Decide with confidence',
      description: 'Proceed, adjust, or reject the idea based on evidence.',
    },
  ];

  return (
    <section className="bg-[#050B14] min-h-screen py-20 px-4 md:px-12 font-sans text-white relative flex flex-col items-center overflow-hidden">
      
      {/* Orqa fondagi yorug'lik effekti (O'ng tomondagi yoy) */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#FDBA74] opacity-5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl w-full relative z-10">
        
        {/* Yuqori Ajratuvchi */}
        <div className="w-full max-w-2xl mx-auto h-[2px] bg-gradient-to-r from-transparent via-[#8B5A2B] to-transparent mb-16 opacity-70"></div>

        {/* Kartalar Konteyneri */}
        <div className="flex flex-col gap-6 relative w-full">
          {steps.map((step, index) => {
            // Chiziqlar qaysi tomonda bo'lishini aniqlaymiz
            const isLeft = index % 2 === 0;
            const isLast = index === steps.length - 1;

            return (
              <div key={index} className="relative w-full">
                
                {/* Asosiy Karta */}
                <div className="bg-[#0A111D] rounded-xl p-6 md:px-10 flex flex-col md:flex-row md:items-center relative z-10 w-full shadow-lg">
                  
                  {/* Chap qism: Raqam va Sarlavha */}
                  <div className="flex items-center gap-5 md:w-[45%] flex-shrink-0 mb-4 md:mb-0">
                    <span className="text-4xl md:text-5xl font-bold text-[#FDBA74]">{step.number}</span>
                    <h3 className="text-lg md:text-xl font-bold text-white">{step.title}</h3>
                  </div>

                  {/* O'rta: Vertikal oltin chiziq (Desktop uchun) */}
                  <div className="hidden md:block w-[2px] h-14 bg-[#8B5A2B] mx-6 opacity-60"></div>
                  
                  {/* O'rta: Gorizontal chiziq (Mobil uchun) */}
                  <div className="md:hidden w-full h-[1px] bg-[#8B5A2B] my-4 opacity-50"></div>

                  {/* O'ng qism: Ta'rif */}
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* CHIZIQLAR (ARROWS) LOGIKASI:
                  Uzuq-uzuq (dashed) border va rounded burchaklar yordamida 'C' shakli yasaldi.
                  top-1/2 orqali birinchi kartaning o'rtasidan boshlanib, keyingisining o'rtasiga boradi.
                */}

                {/* Chap tomondagi uzuq-uzuq chiziq (1->2, 3->4) */}
                {!isLast && isLeft && (
                  <div className="absolute hidden md:block -left-12 top-1/2 w-12 h-[calc(100%+1.5rem)] border-l-[1.5px] border-y-[1.5px] border-dashed border-[#FDBA74] rounded-l-[40px] opacity-60 z-0">
                    <div className="absolute -bottom-[8px] -right-[4px] text-[#FDBA74]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                )}

                {!isLast && !isLeft && (
                  <div className="absolute hidden md:block -right-12 top-1/2 w-12 h-[calc(100%+1.5rem)] border-r-[1.5px] border-y-[1.5px] border-dashed border-[#FDBA74] rounded-r-[40px] opacity-60 z-0">
                    <div className="absolute -bottom-[8px] -left-[4px] text-[#FDBA74]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        <div className="w-full max-w-2xl mx-auto h-[2px] bg-gradient-to-r from-transparent via-[#8B5A2B] to-transparent mt-16 opacity-70"></div>
        
      </div>
    </section>
  );
};