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

const step2Schema = z.object({
    step2_target_customer_profile: z.string().min(40, "Describe your target customer with at least 40 characters."),
    step2_trigger_situation: z.string().min(40, "Describe the situation when they need your solution with at least 40 characters."),
    step2_target_type: z.enum(["B2C", "B2B", "Both"], {
        message: "Select the correct customer target type.",
    }),
})

export function Step2() {
    const updateFormData = useFormStore((state) => state.updateFormData)
    const setStep = useFormStore((state) => state.setStep)
    const savedData = useFormStore((state) => state.formData)

    const form = useForm<z.infer<typeof step2Schema>>({
        resolver: zodResolver(step2Schema),
        defaultValues: {
            step2_target_customer_profile: savedData.step2_target_customer_profile || "",
            step2_trigger_situation: savedData.step2_trigger_situation || "",
            step2_target_type: savedData.step2_target_type || undefined,
        },
    })

    function onSubmit(values: z.infer<typeof step2Schema>) {
        updateFormData(values)
        setStep(3)
    }
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
                <div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 2: Target Customer</h2>
                </div>

                <FormField
                    control={form.control}
                    name="step2_target_customer_profile"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Who exactly is your target customer?</FormLabel>
                            <FormLabel className="text-xs text-muted-grey">Describe their age range, income level, location, and lifestyle or behaviour.</FormLabel>
                            <FormControl>
                                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="More details..." {...field} />
                            </FormControl>
                            {form.formState.errors.step2_target_customer_profile && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step2_target_customer_profile.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="step2_trigger_situation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">What situation are they in when they need your solution?</FormLabel>
                            <FormControl>
                                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="More details..." {...field} />
                            </FormControl>
                            {form.formState.errors.step2_trigger_situation && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step2_trigger_situation.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="step2_target_type"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Are you targeting individuals (B2C), businesses (B2B), or both?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                                        <SelectValue placeholder="Select the current stage" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="B2C">B2C</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="B2B">B2B</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Both">Both</SelectItem>
                                </SelectContent>
                            </Select>
                            {form.formState.errors.step2_target_type && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step2_target_type.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />

                <div className="flex justify-between pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(1)}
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
    );
}