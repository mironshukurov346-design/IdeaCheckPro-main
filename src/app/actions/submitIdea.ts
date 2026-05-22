"use server"

import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'


const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitIdeaAction(formData: any) {
  console.log("Submitting to DB and sending Emails...", formData);

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  try {
    const dbPayload = {
      step0_full_name: formData.step0_full_name,
      step0_email: formData.step0_email,
      step0_phone_number: formData.step0_phone_number,
      step0_referral_source: formData.step0_referral_source,
      step1_one_sentence_idea: formData.step1_one_sentence_idea,
      step1_idea_details: formData.step1_idea_details,
      step1_product_or_service: formData.step1_product_or_service,
      step1_stage: formData.step1_stage,
      step2_target_customer_profile: formData.step2_target_customer_profile,
      step2_trigger_situation: formData.step2_trigger_situation,
      step2_target_type: formData.step2_target_type,
      step3_problem_solved: formData.step3_problem_solved,
      step3_severity: formData.step3_severity,
      step3_current_solutions: formData.step3_current_solutions,
      step3_differentiation: formData.step3_differentiation,
      step3_urgency_reason: formData.step3_urgency_reason,
      step4_competitors_list: formData.step4_competitors_list,
      step4_competitors_strengths: formData.step4_competitors_strengths,
      step4_competitors_weaknesses: formData.step4_competitors_weaknesses,
      step4_online_search_results: formData.step4_online_search_results,
      step4_customer_feedback: formData.step4_customer_feedback,
      step5_monetisation_plan: formData.step5_monetisation_plan,
      step5_planned_price: formData.step5_planned_price,
      step5_pricing_reason: formData.step5_pricing_reason,
      step5_investment_budget: formData.step5_investment_budget,
      step5_revenue_goal_6_months_zar: formData.step5_revenue_goal_6_months_zar,
      step6_launch_timeline: formData.step6_launch_timeline,
      step6_hours_per_week: formData.step6_hours_per_week,
      step6_business_type: formData.step6_business_type,
      step7_commitment_scale: formData.step7_commitment_scale,
      step7_commitment_reason: formData.step7_commitment_reason,
      step7_biggest_fear: formData.step7_biggest_fear,
      step7_potential_failures: formData.step7_potential_failures,
      step7_weakness_to_address: formData.step7_weakness_to_address,
      step7_past_experience: formData.step7_past_experience,
      step7_giving_up_trigger: formData.step7_giving_up_trigger,
      step8_why_you: formData.step8_why_you,
      step8_unfair_advantage: formData.step8_unfair_advantage,
      step8_success_definition_6_months: formData.step8_success_definition_6_months,
      step9_mistake_to_avoid: formData.step9_mistake_to_avoid,
      step9_negative_feedback_received: formData.step9_negative_feedback_received,
      step10_voice_note_url: formData.step10_voice_note_url, 
      step11_report_goal: formData.step11_report_goal,
      step11_ready_to_take_action: formData.step11_ready_to_take_action,
      step12_payment_action: formData.step12_payment_action,
    };

    const { error: dbError } = await supabase
      .from('submissions')
      .insert([dbPayload]);

    if (dbError) throw dbError;

    await resend.emails.send({
      from: 'IdeaCheck Pro <onboarding@resend.dev>',
      to: 'wiglescl@gmail.com',
      subject: `New Submission from ${dbPayload.step0_full_name}`,
      html: `
        <h1>New Business Idea Received!</h1>
        <p><strong>Client:</strong> ${dbPayload.step0_full_name} (${dbPayload.step0_email})</p>
        <p><strong>Idea:</strong> ${dbPayload.step1_one_sentence_idea}</p>
        <p><strong>Package:</strong> ${dbPayload.step12_payment_action}</p>
        <hr />
        <p>View all details in Supabase Dashboard.</p>
        ${dbPayload.step10_voice_note_url ? `<a href="${dbPayload.step10_voice_note_url}">Listen to Voice Note</a>` : 'No voice note.'}
      `
    });

    await resend.emails.send({
      from: 'IdeaCheck Pro <onboarding@resend.dev>',
      to: dbPayload.step0_email,
      subject: 'We received your business idea! - IdeaCheck Pro',
      html: `
        <h2>Hi ${dbPayload.step0_full_name}!</h2>
        <p>Thank you for trusting us with your idea. Our team is already working on your 48-hour validation report.</p>
        <p>We will contact you soon for the next steps.</p>
      `
    });

    return { success: true };

  } catch (error: any) {
    console.error("Action Error:", error);
    return { success: false, message: error.message || "Server error" };
  }
}