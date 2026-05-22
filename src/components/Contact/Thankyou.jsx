'use client';
import React from 'react';

const Thankyou = () => {
  const steps = [
    {
      id: 1,
      text: "We review your submission.",
    },
    {
      id: 2,
      text: "Payment instructions will be sent to you.",
    },
    {
      id: 3,
      text: "Once payment is confirmed, the 48-hour validation period begins.",
    },
    {
      id: 4,
      text: "If clarity is needed, we will contact you for a short call.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white font-sans flex flex-col relative px-6 py-8 md:px-12 md:py-12">
      
      {/* Header - Yuqori chap burchakda */}
      <div className="w-full flex items-start mb-16 md:mb-20">
        <h2 className="text-[14px] font-bold text-[#1a2b56] tracking-wider uppercase">
          THANK YOU!
        </h2>
      </div>

      {/* Asosiy kontent markazlashtirilgan */}
      <div className="flex-grow flex flex-col items-center justify-center max-w-5xl mx-auto w-full pb-20">
        
        {/* Success Icon & Subtitle */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <div className="w-16 h-16 bg-[#cda852] rounded-full flex items-center justify-center mb-6 shadow-md">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-8 w-8 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-[#1a2b56] font-medium text-[16px]">
            Your idea has been submitted.
          </p>
        </div>

        {/* Stepper Timeline */}
        <div className="relative w-full mb-16">
          {/* Connecting Line */}
          <div className="absolute top-6 left-[10%] right-[10%] h-[2px] bg-[#f3ebd8] -z-0 hidden md:block"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center w-full md:w-1/4 relative z-10">
                <div className="w-12 h-12 rounded-full border-[3px] border-[#f3ebd8] bg-white text-[#1a2b56] font-bold text-lg flex items-center justify-center mb-4">
                  {step.id}
                </div>
                <p className="text-center text-[13px] text-[#1a2b56] leading-relaxed px-4">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Button */}
        <div className="flex justify-center mt-4">
          <a 
            href="#" 
            className="bg-[#0b338a] hover:bg-[#08266b] transition-colors text-white text-[15px] font-medium py-3 px-8 rounded-md flex items-center gap-2"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              fill="currentColor" 
              viewBox="0 0 16 16"
            >
              <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.005-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
            </svg>
            Message us on WhatsApp
          </a>
        </div>
        
      </div>
    </div>
  );
};

export default Thankyou;