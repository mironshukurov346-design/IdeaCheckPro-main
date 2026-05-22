"use client"

import { Button } from "@/components/ui/button"

export default function PaymentInstructionsPage() {
  const whatsappNumber = "27123456789"; 
  const message = encodeURIComponent("Hi IdeaCheck Pro, I have just made the payment for my validation report. My name is [ENTER YOUR NAME].");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6">
      <div className="max-w-2xl w-full bg-midnight-blue border border-slate-800 rounded-xl p-8 md:p-12 shadow-premium-card text-center">
        
        <h1 className="font-playfair text-3xl md:text-4xl font-bold text-premium-gold mb-4">
          Thank you. Your idea has been submitted.
        </h1>
        <p className="text-slate-300 mb-8">
          Your information has been received confidentially.
        </p>

        <div className="bg-deep-navy border border-slate-700 rounded-lg p-6 mb-8 text-left space-y-4 text-slate-300">
          <h3 className="text-xl font-bold text-white mb-4">Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>We review your submission.</li>
            <li>Make your payment using the details below.</li>
            <li><strong>Once payment is confirmed, your 48-hour validation period begins.</strong></li>
            <li>If clarity is needed, we contact you for a short call.</li>
          </ol>
        </div>

        <div className="bg-deep-navy border border-slate-700 rounded-lg p-6 mb-8 text-left text-slate-300">
          <h3 className="text-xl font-bold text-white mb-4">Payment Options</h3>
          
          <div className="space-y-6">
            <div>
              <p className="font-bold text-premium-gold">Option 1: EFT (Electronic Funds Transfer)</p>
              <p className="text-sm mt-1">Bank: Standard Bank<br/>Account Name: IdeaCheck Pro<br/>Account No: 123456789<br/>Branch Code: 051001</p>
            </div>
            
            <div>
              <p className="font-bold text-premium-gold">Option 2: PayShap</p>
              <p className="text-sm mt-1">ShapID: ideacheck@std</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-900 rounded border border-slate-800">
            <p className="text-sm text-red-400 font-semibold">Payment Reference Notice:</p>
            <p className="text-sm mt-1">Please use your <strong>Full Name</strong> as your payment reference so we can match it to your submission.</p>
          </div>
        </div>

        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button className="w-full bg-premium-gold text-deep-navy font-bold py-6 text-lg hover:shadow-gold-glow hover:opacity-90">
            I Have Paid — Notify IdeaCheck Pro
          </Button>
        </a>

      </div>
    </div>
  )
}