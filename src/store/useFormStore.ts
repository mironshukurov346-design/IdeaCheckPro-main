import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type IdeaStage = 'Just an idea' | 'Early testing' | 'Already operating';
export type ProblemSeverity = 'Nice to have' | 'Important' | 'Urgent / painful';
export type MonetisationModel = 'One-time sale' | 'Subscription' | 'Service fee' | 'Commission' | 'Not sure';
export type InvestmentRange = 'R0–R1,000' | 'R1,000–R5,000' | 'R5,000–R10,000' | 'R10,000+';
export type LaunchTimeline = 'Immediately' | 'Within 30 days' | '1–3 months' | 'Not sure';
export type ReportGoal = 'Decide whether to proceed' | 'Improve the idea' | 'Prepare to launch' | 'Other';
export type PaymentDecision = 'Yes — proceed to payment' | 'I need more information';

export interface IdeaCheckProFormData {
  privacy_agreement_accepted: boolean;

  // Step 0: Basic Details
  step0_full_name: string;
  step0_email: string;
  step0_phone_number: string;
  step0_referral_source: string;

  // Step 1: The Business Idea
  step1_one_sentence_idea: string;
  step1_idea_details: string;
  step1_product_or_service: string;
  step1_stage: IdeaStage;

  // Step 2: Target Customer
  step2_target_customer_profile: string; 
  step2_trigger_situation: string; 
  step2_target_type: 'B2C' | 'B2B' | 'Both';

  // Step 3: Problem & Solution Fit
  step3_problem_solved: string;
  step3_severity: ProblemSeverity;
  step3_current_solutions: string;
  step3_differentiation: string;
  step3_urgency_reason: string; 

  // Step 4: Market Awareness
  step4_competitors_list: string;
  step4_competitors_strengths: string;
  step4_competitors_weaknesses: string;
  step4_online_search_results: string;
  step4_customer_feedback: string;

  // Step 5: Monetisation & Money
  step5_monetisation_plan: MonetisationModel;
  step5_planned_price: string;
  step5_pricing_reason: string;
  step5_investment_budget: InvestmentRange;
  step5_revenue_goal_6_months_zar: string; 

  // Step 6: Execution & Readiness
  step6_launch_timeline: LaunchTimeline;
  step6_hours_per_week: string;
  step6_business_type: 'Side hustle' | 'Full-time business goal';

  // Step 7: Founder Psychology
  step7_commitment_scale: number; 
  step7_commitment_reason: string;
  step7_biggest_fear: string;
  step7_potential_failures: string;
  step7_weakness_to_address: string;
  step7_past_experience: string;
  step7_giving_up_trigger: string;

  // Step 8: Strategic Clarity
  step8_why_you: string;
  step8_unfair_advantage: string; 
  step8_success_definition_6_months: string;

  // Step 9: What NOT to Do
  step9_mistake_to_avoid: string;
  step9_negative_feedback_received: string;

  // Step 10: Optional Voice Input 
  step10_voice_note_url: string | null; 

  // Step 11: Qualification Gate
  step11_report_goal: ReportGoal;
  step11_ready_to_take_action: 'Yes' | 'Not sure';
  step11_understand_validation_service_only: boolean; 

  // Step 12: Payment Trigger
  step12_payment_action: PaymentDecision;
  
  // Step 13: submission
  step13_submission_confirmed: boolean;
}


interface FormState {
  step: number;
  formData: Partial<IdeaCheckProFormData>;
  setStep: (step: number) => void;
  updateFormData: (data: Partial<IdeaCheckProFormData>) => void;
  clearStorage: () => void;
}


export const useFormStore = create<FormState>()(
  persist(
    (set) => ({
      step: 0,
      formData: {},
      
      setStep: (step) => set({ step }),
      
      updateFormData: (data) => set((state) => ({ 
        formData: { ...state.formData, ...data } 
      })),

      clearStorage: () => set({ step: 0, formData: {} }),
    }),
    {
      name: 'ideacheck-form-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)