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
      incident_edits: {
        Row: {
          changes: NonNullable<Json>
          created_at: string
          id: string
          incident_id: string
        }
        ComputedFields: never
        Insert: {
          changes: NonNullable<Json>
          created_at?: string
          id?: string
          incident_id: string
        }
        Update: {
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_edits_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_notes: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          incident_id: string
          note: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          incident_id: string
          note: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          incident_id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_notes_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      incidents: {
        Row: {
          ai_priority: Database["public"]["Enums"]["incident_priority"] | null
          ai_priority_reason: string | null
          assigned_to: string | null
          assigned_to_name: string | null
          block: string | null
          category: string
          created_at: string
          description: string
          id: string
          location: string
          manager_priority_note: string | null
          photo_path: string | null
          priority: Database["public"]["Enums"]["incident_priority"]
          priority_confirmed: boolean
          priority_reason: string | null
          priority_set_at: string | null
          priority_set_by: string | null
          reporter_edit_seen: boolean
          reporter_edited_at: string | null
          reporter_email: string | null
          reporter_ip_hash: string | null
          reporter_name: string
          resolution_note: string | null
          resolved_at: string | null
          status: Database["public"]["Enums"]["incident_status"]
          submission_key: string | null
          title: string
          tracking_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_priority?: Database["public"]["Enums"]["incident_priority"] | null
          ai_priority_reason?: string | null
          assigned_to?: string | null
          assigned_to_name?: string | null
          block?: string | null
          category: string
          created_at?: string
          description: string
          id?: string
          location: string
          manager_priority_note?: string | null
          photo_path?: string | null
          priority?: Database["public"]["Enums"]["incident_priority"]
          priority_confirmed?: boolean
          priority_reason?: string | null
          priority_set_at?: string | null
          priority_set_by?: string | null
          reporter_edit_seen?: boolean
          reporter_edited_at?: string | null
          reporter_email?: string | null
          reporter_ip_hash?: string | null
          reporter_name: string
          resolution_note?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          submission_key?: string | null
          title: string
          tracking_token?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          ai_priority?: Database["public"]["Enums"]["incident_priority"] | null
          ai_priority_reason?: string | null
          assigned_to?: string | null
          assigned_to_name?: string | null
          block?: string | null
          category?: string
          created_at?: string
          description?: string
          id?: string
          location?: string
          manager_priority_note?: string | null
          photo_path?: string | null
          priority?: Database["public"]["Enums"]["incident_priority"]
          priority_confirmed?: boolean
          priority_reason?: string | null
          priority_set_at?: string | null
          priority_set_by?: string | null
          reporter_edit_seen?: boolean
          reporter_edited_at?: string | null
          reporter_email?: string | null
          reporter_ip_hash?: string | null
          reporter_name?: string
          resolution_note?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          submission_key?: string | null
          title?: string
          tracking_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "incidents_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_priority_set_by_fkey"
            columns: ["priority_set_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          active: boolean
          block: string
          created_at: string
          id: string
          room: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          block: string
          created_at?: string
          id?: string
          room?: string | null
        }
        Update: {
          active?: boolean
          block?: string
          created_at?: string
          id?: string
          room?: string | null
        }
        Relationships: []
      }
      notification_outbox: {
        Row: {
          attempt_count: number
          channel: string
          created_at: string
          event_type: string
          id: string
          idempotency_key: string
          incident_id: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          recipient_email: string
          sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          channel?: string
          created_at?: string
          event_type: string
          id?: string
          idempotency_key: string
          incident_id: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          recipient_email: string
          sent_at?: string | null
        }
        Update: {
          attempt_count?: number
          channel?: string
          created_at?: string
          event_type?: string
          id?: string
          idempotency_key?: string
          incident_id?: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          recipient_email?: string
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_outbox_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          incident_id: string | null
          message: string
          read: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          incident_id?: string | null
          message: string
          read?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          incident_id?: string | null
          message?: string
          read?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      request_log: {
        Row: {
          created_at: string
          id: number
          ip_hash: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          ip_hash: string
          kind: string
        }
        Update: {
          created_at?: string
          id?: number
          ip_hash?: string
          kind?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_incident_note: {
        Args: { _incident_id: string; _note: string }
        Returns: string
      }
      claim_notification_outbox: {
        Args: { _limit?: number }
        Returns: {
          attempt_count: number
          channel: string
          created_at: string
          event_type: string
          id: string
          idempotency_key: string
          incident_id: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          recipient_email: string
          sent_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "notification_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "maintenance" | "user"
      incident_priority: "alta" | "media" | "baixa"
      incident_status: "pendente" | "em_andamento" | "concluido"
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
    Enums: {
      app_role: ["admin", "maintenance", "user"],
      incident_priority: ["alta", "media", "baixa"],
      incident_status: ["pendente", "em_andamento", "concluido"],
    },
  },
} as const
