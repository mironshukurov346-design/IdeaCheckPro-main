import React from 'react';

export default function Confidentiality() {
  const securityItems = [
    {
      title: "What We Collect",
      desc: "Only the information you provide in the intake form.",
      icon: (
        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "How We Use It",
      desc: "To analyze and validate your idea for your report.",
      icon: (
        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "What We Never Do",
      desc: "We never share, sell, publish, or disclose your idea.",
      icon: (
        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: "Your Ownership",
      desc: "You remain the owner of your idea at all times.",
      icon: (
        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] py-20 px-4 md:px-8 flex flex-col items-center justify-center box-border font-sans antialiased">
      
      {/* Karta */}
      <div className="bg-white w-full max-w-[1240px] rounded-[1.75rem] shadow-sm border border-gray-100 p-8 md:p-16 flex flex-col justify-between">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#1e293b] mb-4 leading-tight tracking-tight">Your Idea is Safe With Us</h2>
          <p className="text-[#64748b] text-sm md:text-[16px] font-normal">We take confidentiality seriously.</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          
          {/* Chap ustun: Ro'yxat elementlari */}
          <div className="space-y-8">
            {securityItems.map((item, index) => (
              <div key={index} className="flex items-start group">
                {/* Ikonka qutisi - ustiga kelganda rang o'zgarishi va cursor-pointer effektlari bilan */}
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center shrink-0 mr-4 cursor-pointer group-hover:border-gray-300 transition-colors">
                  {item.icon}
                </div>
                <div className="cursor-pointer">
                  <h4 className="text-[15px] font-bold text-[#1e293b] mb-1 group-hover:text-blue-900 transition-colors">{item.title}</h4>
                  <p className="text-[#64748b] text-[14px] leading-relaxed font-normal">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* O'ng ustun: To'q ko'k NDA bloki */}
          <div className="bg-[#0b1221] rounded-[1.5rem] p-8 md:py-17 md:px-10 flex flex-col items-center text-center shadow-lg w-full box-border">
            <h3 className="text-white text-xl md:text-2xl font-bold mb-4 tracking-tight">NDA Available</h3>
            <p className="text-[#94a3b8] text-sm md:text-[15px] leading-relaxed mb-10 max-w-[320px]">
              If required, we are happy to sign a Non-Disclosure Agreement before we begin.
            </p>
            
            {/* Oltin tugmaga cursor-pointer qo'shildi */}
            <button className="w-full sm:w-64 py-3.5 bg-[#d4af37] hover:bg-[#ca8a04] transition-colors text-gray-900 text-sm font-bold rounded-md shadow-sm tracking-wide cursor-pointer">
              Request NDA
            </button>
          </div>

        </div>

        {/* Pastki xavfsizlik paneli */}
        <div className="mt-16 md:mt-20 bg-[#f8fafc] rounded-xl p-5 flex items-center border border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors group">
          <div className="bg-white w-8 h-8 rounded-lg shadow-sm border border-gray-100 flex items-center justify-center shrink-0 mr-3 group-hover:border-gray-300 transition-colors">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <p className="text-[#475569] text-sm font-medium group-hover:text-gray-900 transition-colors">
            You can request deletion of your data at any time.
          </p>
        </div>

      </div>
    </div>
  );
}