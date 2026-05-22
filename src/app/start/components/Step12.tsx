"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useFormStore } from "@/store/useFormStore"

const step12Schema = z.object({
  step12_payment_action: z.enum(["Yes — proceed to payment", "I need more information"], {
    message: "Select whether you want to proceed or need more information.",
  }),
})

export function Step12() {
  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)
  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step12Schema>>({
    resolver: zodResolver(step12Schema),
    defaultValues: {
      step12_payment_action: savedData.step12_payment_action || undefined,
    },
  })

  function onSubmit(values: z.infer<typeof step12Schema>) {
    updateFormData(values)
    setStep(13)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 12: Payment Trigger</h2>
        </div>

        <FormField
          control={form.control}
          name="step12_payment_action"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Are you ready to proceed with IdeaCheck Pro?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Yes — proceed to payment">Yes — proceed to payment</SelectItem>
                  <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="I need more information">I need more information</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.step12_payment_action && (
                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                  {form.formState.errors.step12_payment_action.message}
                </p>
              )}
            </FormItem>
          )}
        />

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(11)}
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
