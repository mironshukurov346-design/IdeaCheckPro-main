import React from "react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get("name"),
      contact_info: formData.get("contactInfo"),
      
      message: formData.get("message"),
    };

    console.log(data);
  };

  return (
    <section className="min-h-screen bg-[#050B14] px-4 py-16 font-sans text-white flex items-center justify-center">
      <div className="mx-auto w-full max-w-5xl rounded-2xl bg-[#0A111D] p-8 md:p-16 shadow-2xl border border-gray-950">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif tracking-wide text-white mb-6">
                Contact Us
              </h2>
              <p className="text-[#FDBA74] text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-12">
                Please feel free to contact us and we will get back to you soon as we can
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 w-full">
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white placeholder-gray-500 outline-none focus:border-[#FDBA74] transition-colors text-base"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="contactInfo"
                  required
                  placeholder="Email / phone number"
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white placeholder-gray-500 outline-none focus:border-[#FDBA74] transition-colors text-base"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="message"
                  required
                  placeholder="Message"
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white placeholder-gray-500 outline-none focus:border-[#FDBA74] transition-colors text-base"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full md:w-56 rounded-lg bg-[#FDBA74] py-3.5 text-center text-base font-bold text-black shadow-lg transition-all hover:bg-orange-400 active:scale-[0.98]"
                >
                  Send
                </button>
              </div>
            </form>
          </div>

          <div className="md:col-span-5 flex flex-col justify-end space-y-10 pt-8 md:pt-24 border-t border-gray-800 md:border-t-0 md:pl-8">
            <div className="space-y-2">
              <h3 className="text-lg font-bold tracking-wider text-white">
                Visit us
              </h3>
              <p className="text-[#FDBA74] text-base leading-relaxed font-medium">
                261 Homebush Road<br />
                Stathfield South 2136
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold tracking-wider text-white">
                Contact
              </h3>
              <p className="text-[#FDBA74] text-base leading-relaxed font-medium">
                +61 421 302 998<br />
                hello@gmail.com
              </p>
            </div>

            <div className="flex items-center gap-5 pt-4">
              <a href="mailto:hello@gmail.com" className="text-white hover:text-[#FDBA74] transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>

              <a href="https://wa.me/61421302998" target="_blank" rel="noreferrer" className="text-white hover:text-[#FDBA74] transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 12.008 0c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 12.004-11.95 12.004-.003 0-.005 0-.007 0-2.01-.001-3.99-.533-5.739-1.543L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.633-1.019-5.107-2.875-6.964C16.547 1.934 14.075 1.14 11.44 1.14c-5.44 0-9.866 4.425-9.87 9.856-.001 1.745.474 3.447 1.373 4.938l-.423 1.548 1.59-.417zM17.51 14.93c-.303-.151-1.793-.884-2.057-.98-.264-.096-.456-.143-.647.144-.19.286-.738.934-.905 1.124-.167.19-.334.214-.637.063-.303-.151-1.28-.471-2.438-1.504-.903-.805-1.512-1.8-1.69-2.102-.177-.302-.018-.465.133-.615.136-.135.303-.353.454-.53.151-.177.202-.302.303-.504.101-.202.05-.378-.025-.53-.075-.151-.647-1.558-.887-2.134-.233-.56-.47-.485-.647-.494-.167-.008-.36-.01-.553-.01-.193 0-.507.073-.77.361-.264.288-1.01.988-1.01 2.41 0 1.422 1.034 2.795 1.178 2.99.145.195 2.036 3.11 4.931 4.363.688.298 1.225.476 1.643.609.692.22 1.322.19 1.82.115.554-.083 1.793-.733 2.047-1.443.254-.71.254-1.317.177-1.443-.075-.126-.277-.202-.58-.353z"/>
                </svg>
              </a>

              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#FDBA74] transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}