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

const step9Schema = z.object({
  step9_mistake_to_avoid: z.string().min(30, "Describe one mistake to avoid in at least 30 characters."),
  step9_negative_feedback_received: z.string().min(30, "Describe feedback you received in at least 30 characters."),
})

export function Step9() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step9Schema>>({
    resolver: zodResolver(step9Schema),
    defaultValues: {
      step9_mistake_to_avoid: savedData.step9_mistake_to_avoid || "",
      step9_negative_feedback_received: savedData.step9_negative_feedback_received || "",
    },
  })

  function onSubmit(values: z.infer<typeof step9Schema>) {
    updateFormData(values)
    setStep(10)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 9: What NOT to Do</h2>
        </div>

        <FormField
          control={form.control}
          name="step9_mistake_to_avoid"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What is one mistake you want to avoid with this business?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe the mistake..." {...field} />
              </FormControl>
              {form.formState.errors.step9_mistake_to_avoid && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step9_mistake_to_avoid.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step9_negative_feedback_received"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Has anyone told you this is a bad idea? Why?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Summarize the feedback..." {...field} />
              </FormControl>
              {form.formState.errors.step9_negative_feedback_received && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step9_negative_feedback_received.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(8)}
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
