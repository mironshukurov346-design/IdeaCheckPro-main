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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useFormStore } from "@/store/useFormStore"

const step5Schema = z.object({
  step5_monetisation_plan: z.enum(["One-time sale", "Subscription", "Service fee", "Commission", "Not sure"], {
    message: "Select a monetisation model.",
  }),
  step5_planned_price: z.string().min(2, "Enter the price or pricing approach."),
  step5_pricing_reason: z.string().min(30, "Explain why you chose that price."),
  step5_investment_budget: z.enum(["R0–R1,000", "R1,000–R5,000", "R5,000–R10,000", "R10,000+"], {
    message: "Select an investment budget.",
  }),
  step5_revenue_goal_6_months_zar: z.string()
    .regex(/^[0-9]+$/, "Enter a valid revenue goal in ZAR.")
    .min(1, "Enter your revenue goal."),
})

export function Step5() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step5Schema>>({
    resolver: zodResolver(step5Schema),
    defaultValues: {
      step5_monetisation_plan: savedData.step5_monetisation_plan || undefined,
      step5_planned_price: savedData.step5_planned_price || "",
      step5_pricing_reason: savedData.step5_pricing_reason || "",
      step5_investment_budget: savedData.step5_investment_budget || undefined,
      step5_revenue_goal_6_months_zar: savedData.step5_revenue_goal_6_months_zar || "",
    },
  })

  function onSubmit(values: z.infer<typeof step5Schema>) {
    updateFormData(values)
    setStep(6)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 5: Monetisation & Money</h2>
        </div>

        <FormField
          control={form.control}
          name="step5_monetisation_plan"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How do you plan to make money?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select a monetisation model" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="One-time sale">One-time sale</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Subscription">Subscription</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Service fee">Service fee</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Commission">Commission</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Not sure">Not sure</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step5_monetisation_plan && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step5_monetisation_plan.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step5_planned_price"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What price do you plan to charge?</FormLabel>
              <FormControl>
                <Input className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm" placeholder="e.g. R299 or R99/month" {...field} />
              </FormControl>
              {form.formState.errors.step5_planned_price && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step5_planned_price.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step5_pricing_reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Why did you choose that price?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Explain your pricing logic..." {...field} />
              </FormControl>
              {form.formState.errors.step5_pricing_reason && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step5_pricing_reason.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step5_investment_budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How much are you willing to invest to get started?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select an investment range" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="R0–R1,000">R0–R1,000</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="R1,000–R5,000">R1,000–R5,000</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="R5,000–R10,000">R5,000–R10,000</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="R10,000+">R10,000+</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step5_investment_budget && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step5_investment_budget.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step5_revenue_goal_6_months_zar"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What is your revenue goal in 6 months?</FormLabel>
              <FormLabel className="text-xs text-slate-400">State in ZAR.</FormLabel>
              <FormControl>
                <Input type="number" className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm" placeholder="e.g. 50000" {...field} />
              </FormControl>
              {form.formState.errors.step5_revenue_goal_6_months_zar && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step5_revenue_goal_6_months_zar.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(4)}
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
