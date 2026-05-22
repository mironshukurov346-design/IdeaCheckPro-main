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

const step1Schema = z.object({
    step1_one_sentence_idea: z.string().min(60, "Minimum 60 characters"),
    step1_idea_details: z.string().min(200, "Minimum 200 characters"),
    step1_product_or_service: z.string().min(5, "Specify a product or service"),
    step1_stage: z.enum(['Just an idea', 'Early testing', 'Already operating'], {
        message: "Select an idea stage",
    })
})

export function Step1() {
    const updateFormData = useFormStore((state) => state.updateFormData)
    const setStep = useFormStore((state) => state.setStep)
    const savedData = useFormStore((state) => state.formData)

    const form = useForm<z.infer<typeof step1Schema>>({
        resolver: zodResolver(step1Schema),
        defaultValues: {
            step1_one_sentence_idea: savedData.step1_one_sentence_idea || "",
            step1_idea_details: savedData.step1_idea_details || "",
            step1_product_or_service: savedData.step1_product_or_service || "",
            step1_stage: savedData.step1_stage || undefined,
        },
    })

    function onSubmit(values: z.infer<typeof step1Schema>) {
        updateFormData(values)
        setStep(2)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
                <div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 1: The Business Idea</h2>
                </div>
                <FormField
                    control={form.control}
                    name="step1_one_sentence_idea"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">One-sentence business idea</FormLabel>
                            <FormControl>

                                <Input
                                    placeholder="My idea is to build..."
                                    className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm"
                                    {...field}
                                />
                            </FormControl>
                            {form.formState.errors.step1_one_sentence_idea && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step1_one_sentence_idea.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="step1_idea_details"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Idea details</FormLabel>
                            <FormControl>
                                <Textarea className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 shadow-sm" placeholder="More details..." {...field} />
                            </FormControl>
                            {form.formState.errors.step1_idea_details && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step1_idea_details.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="step1_product_or_service"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Product or service?</FormLabel>
                            <FormControl>
                                <Input className="h-12 bg-slate-900/50 border border-slate-700/50 text-white placeholder:text-slate-600 rounded-lg focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition-all duration-300 shadow-sm" placeholder="Software / Physical item" {...field} />
                            </FormControl>
                            {form.formState.errors.step1_product_or_service && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step1_product_or_service.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="step1_stage"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Idea Stage</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                                        <SelectValue placeholder="Select the current stage" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-950 border-slate-800 text-white">
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Just an idea">Just an idea</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Early testing">Early testing</SelectItem>
                                    <SelectItem className="py-2 px-4 text-slate-200 focus:bg-amber-100/10 focus:text-amber-400 cursor-pointer transition-colors" value="Already operating">Already operating</SelectItem>
                                </SelectContent>
                            </Select>
                            {form.formState.errors.step1_stage && (
                                <p className="text-xs font-medium text-red-400 mt-1.5 ml-1">
                                    {form.formState.errors.step1_stage.message}
                                </p>
                            )}
                        </FormItem>
                    )}
                />

                <div className="flex justify-between pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(0)}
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
