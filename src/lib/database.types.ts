export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type TrackCode = 'TRK-01' | 'TRK-02' | 'TRK-03' | 'TRK-04' | 'TRK-05' | 'OTHER';
export type ParticipationCategory = 'ideation' | 'startup_pitching' | 'industry_stall';
export type VerificationStatus =
  | 'pending_verification'
  | 'verified'
  | 'changes_requested'
  | 'rejected';
export type ShortlistStage =
  | 'registered'
  | 'round1_top80'
  | 'finale_selected'
  | 'not_selected';
export type FinaleFeeStatus = 'not_applicable' | 'pending' | 'submitted' | 'verified';
export type ReviewerRole = 'convener' | 'faculty_reviewer' | 'jury' | 'super_admin';

export interface TeamMemberInput {
  name: string;
  email: string;
  phone: string;
  role: string;
  degreeYear: string;
}

export interface Database {
  public: {
    Tables: {
      audit_logs: {
        Row: {
          id: number;
          registration_id: number;
          actor_user_id: string | null;
          actor_label: string;
          action: string;
          details: string;
          created_at: string;
        };
        Insert: {
          id?: never;
          registration_id: number;
          actor_user_id?: string | null;
          actor_label: string;
          action: string;
          details?: string;
          created_at?: string;
        };
        Update: {
          id?: never;
          registration_id?: number;
          actor_user_id?: string | null;
          actor_label?: string;
          action?: string;
          details?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'audit_logs_registration_id_fkey';
            columns: ['registration_id'];
            isOneToOne: false;
            referencedRelation: 'registrations';
            referencedColumns: ['id'];
          },
        ];
      };
      portal_metrics: {
        Row: {
          id: number;
          total_teams: number;
          verified_teams: number;
          decks_uploaded: number;
          round1_shortlisted: number;
          finale_shortlisted: number;
          updated_at: string;
        };
        Insert: {
          id: number;
          total_teams?: number;
          verified_teams?: number;
          decks_uploaded?: number;
          round1_shortlisted?: number;
          finale_shortlisted?: number;
          updated_at?: string;
        };
        Update: {
          id?: number;
          total_teams?: number;
          verified_teams?: number;
          decks_uploaded?: number;
          round1_shortlisted?: number;
          finale_shortlisted?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      registrations: {
        Row: {
          id: number;
          team_code: string;
          user_id: string;
          team_name: string;
          institution: string;
          is_internal_vitap: boolean;
          city: string;
          state: string;
          track_code: TrackCode;
          category: ParticipationCategory;
          venture_title: string;
          problem_statement: string;
          solution_summary: string;
          needs_travel_reimbursement: boolean;
          needs_hostel: boolean;
          lead_name: string;
          lead_email: string;
          lead_phone: string;
          lead_degree_year: string;
          members: TeamMemberInput[];
          pitch_deck_path: string | null;
          pitch_deck_name: string | null;
          pitch_deck_size_bytes: number | null;
          pitch_deck_uploaded_at: string | null;
          pitch_deck_verified: boolean;
          verification_status: VerificationStatus;
          shortlist_stage: ShortlistStage;
          finale_fee_status: FinaleFeeStatus;
          finale_payment_ref: string | null;
          reviewer_notes: string | null;
          reviewed_by: string | null;
          reviewed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: never;
          team_code?: string;
          user_id: string;
          team_name: string;
          institution: string;
          is_internal_vitap?: boolean;
          city: string;
          state: string;
          track_code: TrackCode;
          category: ParticipationCategory;
          venture_title: string;
          problem_statement: string;
          solution_summary: string;
          needs_travel_reimbursement?: boolean;
          needs_hostel?: boolean;
          lead_name: string;
          lead_email: string;
          lead_phone: string;
          lead_degree_year?: string;
          members?: TeamMemberInput[];
          pitch_deck_path?: string | null;
          pitch_deck_name?: string | null;
          pitch_deck_size_bytes?: number | null;
          pitch_deck_uploaded_at?: string | null;
          pitch_deck_verified?: boolean;
          verification_status?: VerificationStatus;
          shortlist_stage?: ShortlistStage;
          finale_fee_status?: FinaleFeeStatus;
          finale_payment_ref?: string | null;
          reviewer_notes?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: never;
          team_code?: string;
          user_id?: string;
          team_name?: string;
          institution?: string;
          is_internal_vitap?: boolean;
          city?: string;
          state?: string;
          track_code?: TrackCode;
          category?: ParticipationCategory;
          venture_title?: string;
          problem_statement?: string;
          solution_summary?: string;
          needs_travel_reimbursement?: boolean;
          needs_hostel?: boolean;
          lead_name?: string;
          lead_email?: string;
          lead_phone?: string;
          lead_degree_year?: string;
          members?: TeamMemberInput[];
          pitch_deck_path?: string | null;
          pitch_deck_name?: string | null;
          pitch_deck_size_bytes?: number | null;
          pitch_deck_uploaded_at?: string | null;
          pitch_deck_verified?: boolean;
          verification_status?: VerificationStatus;
          shortlist_stage?: ShortlistStage;
          finale_fee_status?: FinaleFeeStatus;
          finale_payment_ref?: string | null;
          reviewer_notes?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reviewer_profiles: {
        Row: {
          user_id: string;
          email: string;
          full_name: string;
          role: ReviewerRole;
          designation: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          email: string;
          full_name?: string;
          role: ReviewerRole;
          designation?: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          email?: string;
          full_name?: string;
          role?: ReviewerRole;
          designation?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type RegistrationRow = Database['public']['Tables']['registrations']['Row'];
export type RegistrationInsert = Database['public']['Tables']['registrations']['Insert'];
export type RegistrationUpdate = Database['public']['Tables']['registrations']['Update'];
export type AuditLogRow = Database['public']['Tables']['audit_logs']['Row'];
export type PortalMetricsRow = Database['public']['Tables']['portal_metrics']['Row'];
export type ReviewerProfileRow = Database['public']['Tables']['reviewer_profiles']['Row'];
