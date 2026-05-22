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

const step6Schema = z.object({
    step6_launch_timeline: z.enum(["Immediately", "Within 30 days", "1–3 months", "Not sure"], {
        message: "Select your launch timeline.",
    }),
    step6_hours_per_week: z.string()
        .regex(/^[0-9]{1,3}$/, "Enter a valid number of hours per week.")
        .refine((value) => Number(value) >= 1 && Number(value) <= 168, "Enter a number between 1 and 168."),
    step6_business_type: z.enum(["Side hustle", "Full-time business goal"], {
        message: "Select whether this is a side hustle or a full-time goal.",
    }),
})

export function Step6() {
    const updateFormData = useFormStore((state) => state.updateFormData)
    const setStep = useFormStore((state) => state.setStep)
    const savedData = useFormStore((state) => state.formData)

    const form = useForm<z.infer<typeof step6Schema>>({
        resolver: zodResolver(step6Schema),
        defaultValues: {
            step6_launch_timeline: savedData.step6_launch_timeline || undefined,
            step6_hours_per_week: savedData.step6_hours_per_week || "",
            step6_business_type: savedData.step6_business_type || undefined,
        },
    })

    function onSubmit(values: z.infer<typeof step6Schema>) {
        updateFormData(values)
        setStep(7)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
                <div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 6: Execution & Readiness</h2>
                </div>
                <FormField
                    control={form.control}
                    name="step6_launch_timeline"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">When do you want to launch?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                                        <SelectValue placeholder="Select a launch timeline" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Immediately">Immediately</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Within 30 days">Within 30 days</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="1–3 months">1–3 months</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Not sure">Not sure</SelectItem>
                                </SelectContent>
                            </Select>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="step6_hours_per_week"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How many hours per week can you realistically commit?</FormLabel>
                            <FormControl>
                                <Input className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm" placeholder="My idea is to build..." {...field} />
                            </FormControl>
                            {form.formState.errors.step6_hours_per_week && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step6_hours_per_week.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />


                <FormField
                    control={form.control}
                    name="step6_business_type"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Is this a side hustle or a full-time business goal?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                                        <SelectValue placeholder="Select the business type" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Side hustle">Side hustle</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Full-time business goal">Full-time business goal</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex justify-between pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(5)}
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
