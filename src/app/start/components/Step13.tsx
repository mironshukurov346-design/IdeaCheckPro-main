"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { useFormStore } from "@/store/useFormStore"
import { submitIdeaAction } from "@/app/actions/submitIdea"

const step13Schema = z.object({
  step13_submission_confirmed: z.boolean().refine((val) => val === true, {
    message: "Please confirm before submitting your idea.",
  }),
})

export function Step13() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const formData = useFormStore((state) => state.formData)
  const clearStorage = useFormStore((state) => state.clearStorage)

  const form = useForm<z.infer<typeof step13Schema>>({
    resolver: zodResolver(step13Schema),
    defaultValues: {
      step13_submission_confirmed: formData.step13_submission_confirmed || false,
    },
  })

  async function onSubmit(values: z.infer<typeof step13Schema>) {
    setIsSubmitting(true)
    setSubmitError("")


    updateFormData(values)


    const finalData = { ...formData, ...values }

    try {
      const result = await submitIdeaAction(finalData)

      if (result.success) {
        clearStorage()
        router.push("/payment-instructions")
      } else {
        setSubmitError("Failed to submit. Please try again.")
      }
    } catch (error) {
      setSubmitError("Network error occurred.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Almost Done!</h2>
          <p className="text-slate-400">Step 13: Final Reinforcement</p>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-800 bg-midnight-blue p-6 text-slate-300 shadow-soft-white">
          <p>✓ Your idea is treated as confidential.</p>
          <p>✓ Your report will be delivered within 48 hours after payment confirmation.</p>
          <p>✓ You will receive a clear Go / No-Go verdict.</p>
          <p>✓ You will receive a structured action plan.</p>
        </div>

        <FormField
          control={form.control}
          name="step13_submission_confirmed"
          render={({ field }) => (
            <FormItem className="space-y-0">
              <div className="flex items-center gap-3 group cursor-pointer">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className=" h-5 w-5 border-slate-600 transition-all duration-200 
                       data-[state=checked]:bg-premium-gold data-[state=checked]:border-premium-gold data-[state=checked]:text-black"
                  />
                </FormControl>
                <div className="space-y-1">
                  <FormLabel className="text-sm font-semibold text-slate-400 tracking-wide uppercase leading-relaxed cursor-pointer select-none group-hover:text-slate-200 transition-colors">
                    I confirm the information above and submit my idea.
                  </FormLabel>
          
                </div>
                
              </div>
              {form.formState.errors.step13_submission_confirmed && (
                    <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                      {form.formState.errors.step13_submission_confirmed.message}
                    </p>
                  )}
            </FormItem>
          )}
        />

        {submitError && <p className="text-red-500 text-sm font-medium">{submitError}</p>}

        <div className="flex justify-between pt-6 border-t border-slate-800">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(12)}
            disabled={isSubmitting}
            className="border-slate-700 bg-transparent text-slate-300 hover:text-white hover:bg-slate-800"
          >
            Back
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-premium-gold text-deep-navy font-bold px-8 hover:opacity-90 hover:shadow-gold-glow"
          >
            {isSubmitting ? "Submitting..." : "Submit My Idea"}
          </Button>
        </div>
      </form>
    </Form>
  )
}