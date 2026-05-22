"use client"

import { useState } from "react"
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

import { useFormStore } from "@/store/useFormStore"
import { supabase } from "@/lib/supabase/client" 

const step10Schema = z.object({
  step10_voice_note: z
    .any()
    .optional()
    .nullable()
    .refine(
      (value) =>
        !value ||
        (value instanceof File &&
          [
            "audio/mpeg",
            "audio/mp3",
            "audio/x-m4a",
            "audio/m4a",
            "audio/wav",
            "audio/x-wav",
            "video/mp4",
          ].includes(value.type) &&
          value.size <= 20 * 1024 * 1024),
      "Upload MP3, M4A, WAV or MP4 under 20 MB."
    ),
})

export function Step10() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState("")

  const updateFormData = useFormStore((state) => state.updateFormData)
  const setStep = useFormStore((state) => state.setStep)

  const savedData = useFormStore((state) => state.formData)

  const form = useForm<z.infer<typeof step10Schema>>({
    resolver: zodResolver(step10Schema),
    defaultValues: {
      step10_voice_note: null, 
    },
  })

  async function onSubmit(values: z.infer<typeof step10Schema>) {
    const file = values.step10_voice_note as File | null

    if (!file) {
      setStep(11)
      return
    }

    try {
      setIsUploading(true)
      setUploadError("")

      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `uploads/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('voice-notes')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('voice-notes')
        .getPublicUrl(filePath)

      updateFormData({ step10_voice_note_url: publicUrl })

      setStep(11)
    } catch (error: any) {
      console.error("Upload error:", error)
      setUploadError("Failed to upload audio. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Step 10: Optional Voice Input</h2>
        </div>

        <FormField
          control={form.control}
          name="step10_voice_note"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-slate-300">Upload a voice note explaining your idea in your own words.</FormLabel>
              <FormLabel className="block text-xs text-slate-400 mb-2">
                Accepted file types: MP3, M4A, WAV, MP4. Maximum 20 MB.
              </FormLabel>

              <FormControl>
                <Input
                  type="file"
                  accept=".mp3,.m4a,.wav,.mp4"
                  className="bg-slate-900 border-slate-700 text-slate-300 cursor-pointer"
                  disabled={isUploading}
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null
                    field.onChange(file)
                  }}
                />
              </FormControl>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />


        {uploadError && <p className="text-red-500 text-sm">{uploadError}</p>}

        {savedData.step10_voice_note_url && !form.watch("step10_voice_note") && (
          <p className="text-green-500 text-sm">✓ Voice note uploaded successfully.</p>
        )}

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(9)}
            disabled={isUploading}
            className="border-slate-700 bg-midnight-blue text-premium-gold hover:text-premium-gold hover:bg-slate-800 cursor-pointer"
          >
            Back
          </Button>
          <Button
            type="submit"
            disabled={isUploading}
            className="bg-premium-gold text-black hover:bg-yellow-600 cursor-pointer"
          >
            {isUploading ? "Uploading..." : "Next Step"}
          </Button>
        </div>
      </form>
    </Form>
  )
}