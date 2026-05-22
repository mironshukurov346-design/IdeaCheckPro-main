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

const step4Schema = z.object({
  step4_competitors_list: z.string().min(20, "List at least one competitor or mention none if there are none."),
  step4_competitors_strengths: z.string().min(20, "Describe competitor strengths with at least 20 characters."),
  step4_competitors_weaknesses: z.string().min(20, "Describe competitor weaknesses with at least 20 characters."),
  step4_online_search_results: z.string().min(20, "Describe what you found online with at least 20 characters."),
  step4_customer_feedback: z.string().min(20, "Summarize customer feedback with at least 20 characters."),
})

export function Step4() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step4Schema>>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      step4_competitors_list: savedData.step4_competitors_list || "",
      step4_competitors_strengths: savedData.step4_competitors_strengths || "",
      step4_competitors_weaknesses: savedData.step4_competitors_weaknesses || "",
      step4_online_search_results: savedData.step4_online_search_results || "",
      step4_customer_feedback: savedData.step4_customer_feedback || "",
    },
  })

  function onSubmit(values: z.infer<typeof step4Schema>) {
    updateFormData(values)
    setStep(5)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 4: Market Awareness</h2>
        </div>

        <FormField
          control={form.control}
          name="step4_competitors_list"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Do you know any competitors? List them.</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="List competitors..." {...field} />
              </FormControl>
              {form.formState.errors.step4_competitors_list && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step4_competitors_list.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step4_competitors_strengths"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What do those competitors do well?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe competitor strengths..." {...field} />
              </FormControl>
              {form.formState.errors.step4_competitors_strengths && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step4_competitors_strengths.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step4_competitors_weaknesses"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What do they NOT do well?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe competitor weaknesses..." {...field} />
              </FormControl>
              {form.formState.errors.step4_competitors_weaknesses && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step4_competitors_weaknesses.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step4_online_search_results"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Have you searched for this idea online? What did you find?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Summarize search results..." {...field} />
              </FormControl>
              {form.formState.errors.step4_online_search_results && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step4_online_search_results.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step4_customer_feedback"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Have you spoken to potential customers? What did they say?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Summarize customer feedback..." {...field} />
              </FormControl>
              {form.formState.errors.step4_customer_feedback && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step4_customer_feedback.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(3)}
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
