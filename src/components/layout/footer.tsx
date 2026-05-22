import Link from 'next/link';
import { Container } from "@/components/shared/Container"
import { LogoAndLine } from "@/components/ui/logoAndLine"

export const Footer = () => {
  return (
    <footer className="bg-deep-navy border-t border-slate-800 pt-16 pb-8">
      <Container className="">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <LogoAndLine/>
              {/* <div className='text-center items-center'>
                <span className="font-playfair text-4xl font-bold text-gray-200 tracking-wide">
                  IDEACHECK <span className="text-premium-gold">PRO</span>
                </span>
                <div className="flex items-center w-full my-4 gap-4">
                  <div className="flex-1 border-t border-premium-gold"></div>
                  <h2 className='text-gray-300 text-xs text-center '>VALIDATE. DECIDE. SUCCEED.</h2>
                  <div className="flex-1 border-t border-premium-gold"></div>
                </div>
              </div> */}
              {/* <img src="/logo-long.png" alt="" className='w-80' /> */}
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Validate your business idea before you waste money.
              Get a 48-hour business validation report covering market demand, competitors, and a clear Go / No-Go verdict.
            </p>
            <p className="mt-6 text-xs text-premium-gold uppercase tracking-widest font-semibold">
              100% Confidential • Analyst-Reviewed
            </p>
          </div>


          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider text-sm">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/how-it-works" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/sample-report" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  Sample Report
                </Link>
              </li>
              <li>
                <Link href="/start" className="text-sm text-premium-gold hover:text-white transition-colors font-medium">
                  Start Validation
                </Link>
              </li>
            </ul>
          </div>



          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider text-sm">Support & Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/confidentiality" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  Confidentiality
                </Link>
              </li>
              <li>
                <Link href="/payment-instructions" className="text-sm text-slate-400 hover:text-premium-gold transition-colors">
                  Payment Info
                </Link>
              </li>
            </ul>
          </div>
        </div>


        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} IdeaCheck Pro. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built for South African entrepreneurs
          </p>
        </div>

      </Container>
    </footer>
  );
}