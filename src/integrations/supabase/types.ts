export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      crm_accounts: {
        Row: {
          city: string | null
          company: string
          country: string | null
          created_at: string | null
          hook: string | null
          id: string
          instagram: string | null
          linkedin: string | null
          niche: string | null
          priority: string | null
          project: string
          source: string | null
          website: string | null
        }
        Insert: {
          city?: string | null
          company: string
          country?: string | null
          created_at?: string | null
          hook?: string | null
          id?: string
          instagram?: string | null
          linkedin?: string | null
          niche?: string | null
          priority?: string | null
          project: string
          source?: string | null
          website?: string | null
        }
        Update: {
          city?: string | null
          company?: string
          country?: string | null
          created_at?: string | null
          hook?: string | null
          id?: string
          instagram?: string | null
          linkedin?: string | null
          niche?: string | null
          priority?: string | null
          project?: string
          source?: string | null
          website?: string | null
        }
        Relationships: []
      }
      crm_assets: {
        Row: {
          account_id: string | null
          created_at: string | null
          id: string
          kind: string | null
          touch_id: string | null
          url: string
        }
        Insert: {
          account_id?: string | null
          created_at?: string | null
          id?: string
          kind?: string | null
          touch_id?: string | null
          url: string
        }
        Update: {
          account_id?: string | null
          created_at?: string | null
          id?: string
          kind?: string | null
          touch_id?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_assets_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_assets_touch_id_fkey"
            columns: ["touch_id"]
            isOneToOne: false
            referencedRelation: "crm_touches"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_contacts: {
        Row: {
          account_id: string
          channel_url: string | null
          created_at: string | null
          email: string | null
          handle: string | null
          id: string
          person: string | null
          phone: string | null
          role: string | null
        }
        Insert: {
          account_id: string
          channel_url?: string | null
          created_at?: string | null
          email?: string | null
          handle?: string | null
          id?: string
          person?: string | null
          phone?: string | null
          role?: string | null
        }
        Update: {
          account_id?: string
          channel_url?: string | null
          created_at?: string | null
          email?: string | null
          handle?: string | null
          id?: string
          person?: string | null
          phone?: string | null
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_contacts_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_notes: {
        Row: {
          account_id: string
          body: string
          created_at: string | null
          id: string
        }
        Insert: {
          account_id: string
          body: string
          created_at?: string | null
          id?: string
        }
        Update: {
          account_id?: string
          body?: string
          created_at?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_notes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_touches: {
        Row: {
          account_id: string
          answer: string | null
          answered_at: string | null
          channel: string | null
          contact_id: string | null
          contacted_at: string | null
          created_at: string | null
          id: string
          note: string | null
          project: string
          reminded_at: string | null
          reminder_text: string | null
          status: string
          step: number
          text: string | null
          updated_at: string | null
        }
        Insert: {
          account_id: string
          answer?: string | null
          answered_at?: string | null
          channel?: string | null
          contact_id?: string | null
          contacted_at?: string | null
          created_at?: string | null
          id?: string
          note?: string | null
          project: string
          reminded_at?: string | null
          reminder_text?: string | null
          status?: string
          step?: number
          text?: string | null
          updated_at?: string | null
        }
        Update: {
          account_id?: string
          answer?: string | null
          answered_at?: string | null
          channel?: string | null
          contact_id?: string | null
          contacted_at?: string | null
          created_at?: string | null
          id?: string
          note?: string | null
          project?: string
          reminded_at?: string | null
          reminder_text?: string | null
          status?: string
          step?: number
          text?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_touches_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_touches_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          age_restricted: boolean
          brand: string
          brief: string
          consent_at: string
          created_at: string
          email: string
          first_product: string
          id: string
          language: string
          name: string
          notified_at: string | null
          plan_interest: string
          preselected_plan: string | null
          proposal_draft: string | null
          source: string
          status: string
          transcript: Json | null
          utm: Json | null
          website: string | null
        }
        Insert: {
          age_restricted?: boolean
          brand: string
          brief: string
          consent_at: string
          created_at?: string
          email: string
          first_product: string
          id?: string
          language: string
          name: string
          notified_at?: string | null
          plan_interest: string
          preselected_plan?: string | null
          proposal_draft?: string | null
          source: string
          status?: string
          transcript?: Json | null
          utm?: Json | null
          website?: string | null
        }
        Update: {
          age_restricted?: boolean
          brand?: string
          brief?: string
          consent_at?: string
          created_at?: string
          email?: string
          first_product?: string
          id?: string
          language?: string
          name?: string
          notified_at?: string | null
          plan_interest?: string
          preselected_plan?: string | null
          proposal_draft?: string | null
          source?: string
          status?: string
          transcript?: Json | null
          utm?: Json | null
          website?: string | null
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          bucket: string
          count: number
          ip_hash: string
          window_start: string
        }
        Insert: {
          bucket: string
          count?: number
          ip_hash: string
          window_start: string
        }
        Update: {
          bucket?: string
          count?: number
          ip_hash?: string
          window_start?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      chat_rate_hit: { Args: { _ip_hash: string }; Returns: boolean }
      is_crm_user: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
