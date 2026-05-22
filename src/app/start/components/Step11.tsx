"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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

const step11Schema = z.object({
  step11_report_goal: z.enum(["Decide whether to proceed", "Improve the idea", "Prepare to launch", "Other"], {
    message: "Select what you want to achieve from this report.",
  }),
  step11_ready_to_take_action: z.enum(["Yes", "Not sure"], {
    message: "Select whether you are ready to take action.",
  }),
  step11_understand_validation_service_only: z.boolean().refine((val) => val === true, {
    message: "You must check this box to continue",
  }),
})

export function Step11() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step11Schema>>({
    resolver: zodResolver(step11Schema),
    defaultValues: {
      step11_report_goal: savedData.step11_report_goal || undefined,
      step11_ready_to_take_action: savedData.step11_ready_to_take_action || undefined,
      step11_understand_validation_service_only: savedData.step11_understand_validation_service_only || false,
    },
  })

  function onSubmit(values: z.infer<typeof step11Schema>) {
    updateFormData(values)
    setStep(12)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 11: Qualification Gate</h2>
        </div>

        <FormField
          control={form.control}
          name="step11_report_goal"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What do you want to achieve from this report?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select a report goal" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Decide whether to proceed">Decide whether to proceed</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Improve the idea">Improve the idea</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Prepare to launch">Prepare to launch</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step11_report_goal && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step11_report_goal.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step11_ready_to_take_action"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Are you ready to take action based on the results of this report?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Yes">Yes</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Not sure">Not sure</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step11_ready_to_take_action && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step11_ready_to_take_action.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="step11_understand_validation_service_only"
          render={({ field }) => (
            <FormItem className="space-y-0">
              <div className="flex items-start gap-3 group cursor-pointer">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="mt-1 h-5 w-5 border-slate-600 transition-all duration-200 
                       data-[state=checked]:bg-premium-gold data-[state=checked]:border-premium-gold data-[state=checked]:text-black"
                  />
                </FormControl>
                <FormLabel className="text-sm font-semibold text-slate-400 tracking-wide uppercase leading-relaxed cursor-pointer select-none group-hover:text-slate-200 transition-colors">
                  I understand this is a business validation service only, not a business plan writing or execution service.
                </FormLabel>
              </div>
              {form.formState.errors.step11_understand_validation_service_only && (
                <p className="text-xs font-medium text-red-400 mt-2 ml-1">
                  {form.formState.errors.step11_understand_validation_service_only.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(10)}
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
