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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useFormStore } from "@/store/useFormStore"

const step3Schema = z.object({
  step3_problem_solved: z.string().min(40, "Describe the problem your idea solves in at least 40 characters."),
  step3_severity: z.enum(["Nice to have", "Important", "Urgent / painful"], {
    message: "Select the problem severity.",
  }),
  step3_current_solutions: z.string().min(40, "Describe how customers currently solve this problem in at least 40 characters."),
  step3_differentiation: z.string().min(40, "Explain why your solution is better in at least 40 characters."),
  step3_urgency_reason: z.string().min(40, "Explain why this problem must be solved now in at least 40 characters."),
})

export function Step3() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step3Schema>>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      step3_problem_solved: savedData.step3_problem_solved || "",
      step3_severity: savedData.step3_severity || undefined,
      step3_current_solutions: savedData.step3_current_solutions || "",
      step3_differentiation: savedData.step3_differentiation || "",
      step3_urgency_reason: savedData.step3_urgency_reason || "",
    },
  })

  function onSubmit(values: z.infer<typeof step3Schema>) {
    updateFormData(values)
    setStep(4)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 3: Problem & Solution Fit</h2>
        </div>

        <FormField
          control={form.control}
          name="step3_problem_solved"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What problem does your idea solve?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe the problem..." {...field} />
              </FormControl>
              {form.formState.errors.step3_problem_solved && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step3_problem_solved.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step3_severity"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How serious is this problem for your customer?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem value="Nice to have">Nice to have</SelectItem>
                  <SelectItem value="Important">Important</SelectItem>
                  <SelectItem value="Urgent / painful">Urgent / painful</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step3_severity && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step3_severity.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step3_current_solutions"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How are customers currently solving this problem?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Explain current solutions..." {...field} />
              </FormControl>
              {form.formState.errors.step3_current_solutions && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step3_current_solutions.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step3_differentiation"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Why is your solution better than existing options?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Describe your advantage..." {...field} />
              </FormControl>
              {form.formState.errors.step3_differentiation && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step3_differentiation.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step3_urgency_reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Why does this problem need to be solved now? What has changed?</FormLabel>
              <FormControl>
                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="Explain why now..." {...field} />
              </FormControl>
              {form.formState.errors.step3_urgency_reason && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step3_urgency_reason.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(2)}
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
