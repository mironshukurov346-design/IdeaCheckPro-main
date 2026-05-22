"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { useFormStore } from "@/store/useFormStore"

const step8Schema = z.object({
  step8_why_you: z.string().min(30, "Explain why you are the right person to build this in at least 30 characters."),
  step8_unfair_advantage: z.string().min(20, "Describe your unfair advantage in at least 20 characters."),
  step8_success_definition_6_months: z.string().min(30, "Explain what success looks like in 6 months in at least 30 characters."),
})

export function Step8() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step8Schema>>({
    resolver: zodResolver(step8Schema),
    defaultValues: {
      step8_why_you: savedData.step8_why_you || "",
      step8_unfair_advantage: savedData.step8_unfair_advantage || "",
      step8_success_definition_6_months: savedData.step8_success_definition_6_months || "",
    },
  })

  function onSubmit(values: z.infer<typeof step8Schema>) {
    updateFormData(values)
    setStep(9)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 8: Strategic Clarity</h2>
        </div>

        <FormField
          control={form.control}
          name="step8_why_you"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Why are YOU the right person to build this?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Explain why you're the right founder..." {...field} />
              </FormControl>
              {form.formState.errors.step8_why_you && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step8_why_you.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step8_unfair_advantage"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Do you have any unfair advantage — such as skills, network, experience, access, or background?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe your unfair advantage..." {...field} />
              </FormControl>
              {form.formState.errors.step8_unfair_advantage && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step8_unfair_advantage.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step8_success_definition_6_months"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What would success look like in 6 months? Be specific.</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe success metrics and outcomes..." {...field} />
              </FormControl>
              {form.formState.errors.step8_success_definition_6_months && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step8_success_definition_6_months.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(7)}
            className="border-slate-700 bg-midnight-blue text-premium-gold hover:text-premium-gold hover:bg-slate-800 cursor-pointer"
          >
            Back
          </Button>
          <Button type="submit" className="bg-premium-gold text-black hover:bg-yellow-600 cursor-pointer">
            Next Step
          </Button>
        </div>
      </form>
    </Form>
  )
}
