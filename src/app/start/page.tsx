"use client"

import { useFormStore } from "@/store/useFormStore"
import { Step0 } from "./components/Step0"
import { Step1 } from "./components/Step1"
import { Step2 } from "./components/Step2"
import { Step3 } from "./components/Step3"
import { Step4 } from "./components/Step4"
import { Step5 } from "./components/Step5"
import { Step6 } from "./components/Step6"
import { Step7 } from "./components/Step7"
import { Step8 } from "./components/Step8"
import { Step9 } from "./components/Step9"
import { Step10 } from "./components/Step10"
import { Step11 } from "./components/Step11"
import { Step12 } from "./components/Step12"
import { Step13 } from "./components/Step13"

export default function StartValidationPage() {
    const step = useFormStore((state) => state.step)

    const progress = (step / 13) * 100

    return (
        <div className="min-h-screen bg-deep-navy py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">

                <div className="mb-10">
                    <h1 className="font-playfair text-4xl text-white font-bold mb-2">Start Your Validation</h1>
                    <p className="text-slate-400">Everything you share is strictly confidential.</p>
                </div>

                <div className="mb-8">
                    <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium">
                        <span>Step {step } of 13</span>
                        <span>{Math.round(progress)}% Complete</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                            className="bg-premium-gold h-full rounded-full transition-all duration-500 ease-in-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="bg-midnight-blue border border-slate-800 rounded-xl p-6 md:p-10 shadow-premium-card">
                    {step === 0 && <Step0 />}
                    {step === 1 && <Step1 />}
                    {step === 2 && <Step2 />}
                    {step === 3 && <Step3 />}
                    {step === 4 && <Step4 />}
                    {step === 5 && <Step5 />}
                    {step === 6 && <Step6 />}
                    {step === 7 && <Step7 />}
                    {step === 8 && <Step8 />}
                    {step === 9 && <Step9 />}
                    {step === 10 && <Step10 />}
                    {step === 11 && <Step11 />}
                    {step === 12 && <Step12 />}
                    {step === 13 && <Step13 />}
                </div>

            </div>
        </div>
    )
}