import { Container } from "@/components/shared/Container";

export const Pricing = () => {
  // Chetki kartalar uchun (sichqoncha borganda o'zgaradi)
  const normalCard =
    "group bg-[#0A111D] border-2 border-transparent rounded-2xl p-8 relative flex flex-col transition-all duration-500 ease-out hover:border-[#FDBA74] hover:shadow-2xl hover:shadow-orange-900/20 hover:-translate-y-2 hover:z-20 bg-clip-padding";
  const normalButton =
    "w-full bg-transparent border border-gray-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 group-hover:bg-[#FDBA74] group-hover:text-black group-hover:border-transparent";

  // O'rtadagi asosiy karta uchun (doim kattaroq va ajralib turadi)
  const highlightedCard =
    "bg-[#0A111D] border-2 border-[#FDBA74] shadow-2xl shadow-orange-900/20 rounded-2xl p-8 relative flex flex-col transform lg:scale-105 z-10 bg-clip-padding";
  const highlightedButton =
    "w-full bg-[#FDBA74] text-black font-bold py-3 rounded-lg hover:bg-orange-400 transition-all duration-300";

  return (
    <section 
      className="bg-[#050B14] bg-cover bg-no-repeat min-h-screen py-20 font-sans text-white relative flex items-center justify-center w-full"
      style={{ backgroundImage: `url('/bg2.png')` }}
    >
      <Container>
        <div className="w-full max-w-7xl mx-auto relative z-10 px-4">
          
          {/* Top Divider */}
          <div className="w-3/4 max-w-3xl mx-auto h-px bg-gradient-to-r from-transparent via-[#8B5A2B] to-transparent mb-12"></div>

          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-[#FDBA74] text-4xl md:text-5xl font-bold tracking-wide mb-2">
              Pricing
            </h2>
            <p className="text-xl md:text-3xl font-semibold text-gray-100">
              Simple Transparent Valuable
            </p>
          </div>

          {/* Pricing Cards Container */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 items-stretch text-left">
            
            {/* Card 1: Light Validation */}
            <div className={normalCard}>
              <h3 className="text-center text-xl font-semibold mb-4">Light Validation</h3>
              <div className="text-center mb-2">
                <span className="text-4xl font-bold">R499</span>
              </div>
              <p className="text-center text-gray-400 text-sm">For simple ideas</p>
              <div className="w-16 h-px bg-gray-600 mx-auto mt-4 mb-8 transition-colors duration-300 group-hover:bg-[#FDBA74]"></div>

              <ul className="space-y-4 flex-grow text-gray-300 text-sm">
                {[
                  "Validation report",
                  "Demand check",
                  "Competitors list",
                  "Basic monetisation view",
                  "Clear Go / No-Go verdict",
                  "7-day action plan",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-[#FDBA74] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4">
                <button className={normalButton}>Choose Light</button>
              </div>
            </div>

            {/* Card 2: Full Validation (O'rtadagi Highlighted Karta) */}
            <div className={highlightedCard}>
              {/* Badge - Endi default holatda ham to'q sariq */}
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FDBA74] text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Most Popular
              </span>

              <h3 className="text-center text-xl font-semibold mb-4 mt-2">Full Validation</h3>
              <div className="text-center mb-2">
                <span className="text-4xl font-bold">R1,499</span>
              </div>
              <p className="text-center text-gray-400 text-sm">Full report</p>
              <div className="w-16 h-px bg-[#FDBA74] mx-auto mt-4 mb-8"></div>

              <ul className="space-y-4 flex-grow text-gray-200 text-sm">
                {[
                  "Full validation report",
                  "Competitor analysis",
                  "Market demand review",
                  "Monetisation review",
                  "Risk assessment",
                  "Improvement plan",
                  "7-day action plan",
                  "Clear Go / No-Go verdict",
                  "Market plan",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-[#FDBA74] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4">
                <button className={highlightedButton}>Choose Full Validation</button>
              </div>
            </div>

            {/* Card 3: Strategy call */}
            <div className={normalCard}>
              <h3 className="text-center text-xl font-semibold mb-4">Strategy call</h3>
              <div className="text-center mb-2">
                <span className="text-4xl font-bold">R450</span>
              </div>
              <p className="text-center text-gray-400 text-sm">Optional add-on</p>
              <div className="w-16 h-px bg-gray-600 mx-auto mt-4 mb-8 transition-colors duration-300 group-hover:bg-[#FDBA74]"></div>

              <ul className="space-y-4 flex-grow text-gray-300 text-sm">
                {[
                  "30-minute call",
                  "Clarification session",
                  "Next-step guidance",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-[#FDBA74] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4">
                <button className={normalButton}>Start Full Validation</button>
              </div>
            </div>

          </div>

          {/* Bottom Divider */}
          <div className="w-3/4 max-w-3xl mx-auto h-px bg-gradient-to-r from-transparent via-[#8B5A2B] to-transparent mt-16"></div>
          
        </div>
      </Container>
    </section>
  );
};