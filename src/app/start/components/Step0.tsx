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
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { useFormStore } from "@/store/useFormStore"

const step0Schema = z.object({
    step0_full_name: z.string().min(2, "Please enter a valid full name"),
    step0_email: z.string().email("Please enter a valid email address"),
    step0_phone_number: z.string().regex(/^\+?[0-9\s\-()]{7,15}$/, "Please enter a valid phone number"),
    step0_referral_source: z.string().min(1, "Please select an option"),
})

export function Step0() {
    const updateFormData = useFormStore((state) => state.updateFormData)
    const setStep = useFormStore((state) => state.setStep)
    const savedData = useFormStore((state) => state.formData)

    const form = useForm<z.infer<typeof step0Schema>>({
        resolver: zodResolver(step0Schema),
        mode: "onChange",
        defaultValues: {
            step0_full_name: savedData.step0_full_name || "",
            step0_email: savedData.step0_email || "",
            step0_phone_number: savedData.step0_phone_number || "",
            step0_referral_source: savedData.step0_referral_source || "",
        },
    })

    function onSubmit(values: z.infer<typeof step0Schema>) {
        updateFormData(values)
        setStep(1)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full max-w-lg mx-auto">
                <div className="mb-8">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 0: Basic Details</h2>
                    <p className="text-slate-400 text-sm font-medium">Please fill in your personal information to proceed.</p>
                </div>

                <div className="space-y-5">
                    <FormField
                        control={form.control}
                        name="step0_full_name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Full Name</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="John Doe"
                                        className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm"
                                        {...field}
                                    />
                                </FormControl>
                                {form.formState.errors.step0_full_name && (
                                    <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                        {form.formState.errors.step0_full_name.message}
                                    </p>
                                )}
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="step0_email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Email Address</FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm"
                                        {...field}
                                    />
                                </FormControl>
                                {form.formState.errors.step0_email && (
                                    <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                        {form.formState.errors.step0_email.message}
                                    </p>
                                )}
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="step0_phone_number"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Phone Number</FormLabel>
                                <FormControl>
                                    <Input
                                        type="tel"
                                        placeholder="+27 12 345 6789"
                                        className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm"
                                        {...field}
                                    />
                                </FormControl>
                                {form.formState.errors.step0_phone_number && (
                                    <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                        {form.formState.errors.step0_phone_number.message}
                                    </p>
                                )}
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="step0_referral_source"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">How did you hear about us?</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-12 bg-slate-900/50 border border-slate-700/50 text-white rounded-lg focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 shadow-sm">
                                            <SelectValue placeholder="Select an option" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="bg-[#0f172a] border border-slate-800 shadow-2xl rounded-xl overflow-hidden backdrop-blur-xl">
                                        <SelectItem value="google" className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors">Google Search</SelectItem>
                                        <SelectItem value="youtube" className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors">YouTube</SelectItem>
                                        <SelectItem value="tiktok" className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors">TikTok</SelectItem>
                                        <SelectItem value="friends" className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors">Friends / Colleagues</SelectItem>
                                        <SelectItem value="other" className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                {form.formState.errors.step0_referral_source && (
                                    <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                        {form.formState.errors.step0_referral_source.message}
                                    </p>
                                )}
                            </FormItem>
                        )}
                    />
                </div>

                <div className="flex justify-end pt-8">
                    <Button
                        type="submit"
                        className="h-12 px-10 rounded-lg bg-linear-to-r from-amber-500 to-yellow-600 text-black font-bold text-base tracking-wide hover:from-amber-400 hover:to-yellow-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-[1.02] transition-all duration-300 border-none"
                    >
                        Next Step
                    </Button>
                </div>
            </form>
        </Form>
    )
}