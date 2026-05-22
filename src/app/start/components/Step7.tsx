"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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

const step7Schema = z.object({
  step7_commitment_scale: z.number()
    .int()
    .min(1, "Enter a number between 1 and 10.")
    .max(10, "Enter a number between 1 and 10."),
  step7_commitment_reason: z.string().min(30, "Describe why you chose that number."),
  step7_biggest_fear: z.string().min(30, "Describe your biggest fear."),
  step7_potential_failures: z.string().min(30, "Describe what could go wrong."),
  step7_weakness_to_address: z.string().min(20, "Describe one weakness to address."),
  step7_past_experience: z.string().min(30, "Describe your past experience with business or projects."),
  step7_giving_up_trigger: z.string().min(30, "Describe what would cause you to give up."),
})

export function Step7() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step7Schema>>({
    resolver: zodResolver(step7Schema),
    defaultValues: {
      step7_commitment_scale: savedData.step7_commitment_scale ?? 1,
      step7_commitment_reason: savedData.step7_commitment_reason || "",
      step7_biggest_fear: savedData.step7_biggest_fear || "",
      step7_potential_failures: savedData.step7_potential_failures || "",
      step7_weakness_to_address: savedData.step7_weakness_to_address || "",
      step7_past_experience: savedData.step7_past_experience || "",
      step7_giving_up_trigger: savedData.step7_giving_up_trigger || "",
    },
  })

  function onSubmit(values: z.infer<typeof step7Schema>) {
    updateFormData(values)
    setStep(8)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 7: Founder Psychology</h2>
        </div>

        <FormField
          control={form.control}
          name="step7_commitment_scale"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">On a scale of 1–10, how committed are you to this idea?</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm"
                  placeholder="Enter a number between 1 and 10"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              {form.formState.errors.step7_commitment_scale && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_commitment_scale.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_commitment_reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Why did you choose that number?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Explain your commitment level..." {...field} />
              </FormControl>
              {form.formState.errors.step7_commitment_reason && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_commitment_reason.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_biggest_fear"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What is your biggest fear about this idea?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe your biggest fear..." {...field} />
              </FormControl>
              {form.formState.errors.step7_biggest_fear && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_biggest_fear.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_potential_failures"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What do you think could go wrong?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe potential failures..." {...field} />
              </FormControl>
              {form.formState.errors.step7_potential_failures && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_potential_failures.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_weakness_to_address"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What is one thing you know you are NOT good at that this business needs?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe the weakness..." {...field} />
              </FormControl>
              {form.formState.errors.step7_weakness_to_address && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_weakness_to_address.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_past_experience"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Have you tried a business before? What happened?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe your past experience..." {...field} />
              </FormControl>
              {form.formState.errors.step7_past_experience && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_past_experience.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step7_giving_up_trigger"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What would cause you to give up on this idea?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe your giving-up trigger..." {...field} />
              </FormControl>
              {form.formState.errors.step7_giving_up_trigger && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step7_giving_up_trigger.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(6)}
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