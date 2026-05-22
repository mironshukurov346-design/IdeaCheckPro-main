import Link from 'next/link';
import React from 'react';

export default function SampleReport() {
  const reportIncludes = [
    "Executive Summary",
    "Market Demand Analysis",
    "Competitor Breakdown",
    "Monetisation Review",
    "Risk Assessment",
    "Strengths & Weaknesses",
    "Improvement Recommendations",
    "7-Day Action Plan",
    "Go / No-Go Verdict"
  ];

  const CheckIcon = () => (
    <svg className="w-5 h-5 text-[#22c55e] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
    </svg>
  );

  return (
    // Orqa fon chiroyli och kulrang (f8fafc) bo'lib, oq karta aniq ajralib turadi
    <div className="w-full min-h-screen bg-[#f8fafc] py-16 px-4 md:px-8 flex flex-col items-center justify-center box-border font-sans antialiased">
      
      {/* Oq karta: Border va shadow qaytarildi, eni esa kengaytirildi (max-w-[1240px]) */}
      <div className="bg-white w-full max-w-[1240px] rounded-[1.75rem] shadow-sm border border-gray-100 p-8 md:p-14 flex flex-col justify-between">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#1e293b] mb-3 leading-tight tracking-tight">Sample Report</h2>
          <p className="text-[#64748b] text-sm md:text-[16px] font-normal">See the quality and depth of our validation.</p>
        </div>

        {/* Main Content Grid - Eni kengroq bo'lgani uchun gap (oraliq masofa) kattalashtirildi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          
          {/* Chap ustun: To'q ko'k rangli Score Card */}
          <div className="bg-[#0b1221] rounded-[1.5rem] p-6 md:p-8 flex flex-col shadow-lg w-full box-border">
            <h3 className="text-[#94a3b8] text-[11px] font-bold tracking-widest mb-6 uppercase">Idea Score</h3>
            
            <div className="flex items-center justify-between mb-8 px-2 md:px-4">
              {/* Doira ichidagi 82/100 */}
              <div className="relative w-[110px] h-[110px] shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#1e293b" strokeWidth="6" />
                  <circle 
                    cx="50" cy="50" r="44" 
                    fill="none" 
                    stroke="#eab308" 
                    strokeWidth="6" 
                    strokeDasharray="276" 
                    strokeDashoffset="50" 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-white leading-none">82</span>
                  <span className="text-[10px] text-gray-400 mt-1 font-semibold">/ 100</span>
                </div>
              </div>

              {/* Verdict (GO) */}
              <div className="text-center pr-4 md:pr-8">
                <p className="text-[#94a3b8] text-[11px] font-bold tracking-widest mb-1 uppercase">Verdict</p>
                <p className="text-4xl md:text-5xl font-extrabold text-[#86efac] leading-none tracking-wide">GO</p>
              </div>
            </div>

            {/* Metrikalar jadvali */}
            <div className="bg-[#121c2f] rounded-xl p-4 md:p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-[#1e293b] pb-2.5">
                <span className="text-[#94a3b8] text-sm font-medium">Market Demand</span>
                <span className="text-[#86efac] font-bold text-[10px] tracking-wider">HIGH</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#1e293b] pb-2.5">
                <span className="text-[#94a3b8] text-sm font-medium">Competition</span>
                <span className="text-yellow-500 font-bold text-[10px] tracking-wider">MEDIUM</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#1e293b] pb-2.5">
                <span className="text-[#94a3b8] text-sm font-medium">Monetisation</span>
                <span className="text-[#86efac] font-bold text-[10px] tracking-wider">HIGH</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#1e293b] pb-2.5">
                <span className="text-[#94a3b8] text-sm font-medium">Risk level</span>
                <span className="text-[#86efac] font-bold text-[10px] tracking-wider">LOW</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[#94a3b8] text-sm font-medium">Execution Readiness</span>
                <span className="text-[#86efac] font-bold text-[10px] tracking-wider">HIGH</span>
              </div>
            </div>
          </div>

          {/* O'ng ustun: Ro'yxat */}
          <div className="md:pl-6 flex flex-col justify-center h-full pt-2 md:pt-4">
            <h3 className="text-[18px] font-bold text-[#1e293b] mb-6">Your report includes:</h3>
            <ul className="space-y-[1.2rem]">
              {reportIncludes.map((item, index) => (
                <li key={index} className="flex items-center text-[15px] text-[#475569] font-medium tracking-wide">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pastki tugmalar */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 mt-14 md:mt-16">
          <button className="w-full sm:w-56 py-3.5 bg-[#153a8a] hover:bg-[#1e3a8a] transition-colors text-white text-sm font-semibold rounded-md shadow-sm tracking-wide">
            View Sample Pages
          </button>
         <Link href='/start'>
          <button className="w-full sm:w-56 py-3.5 bg-[#d4af37] hover:bg-[#ca8a04] transition-colors text-gray-900 text-sm font-medium rounded-md shadow-sm tracking-wide">
            Start <span className="font-bold">My</span> Validation
          </button>
         </Link>
        </div>

      </div>
    </div>
  );
}