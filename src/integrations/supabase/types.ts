export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          role: string | null
          updated_at: string | null
          avatar_url: string | null
        }
        Insert: {
          id: string
          full_name?: string | null
          role?: string | null
          updated_at?: string | null
          avatar_url?: string | null
        }
        Update: {
          id?: string
          full_name?: string | null
          role?: string | null
          updated_at?: string | null
          avatar_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      products: {
        Row: {
          id: string
          name: string
          brand: string | null
          price: number
          image_url: string | null
          category: string | null
          stock_quantity: number | null
          description: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          brand?: string | null
          price: number
          image_url?: string | null
          category?: string | null
          stock_quantity?: number | null
          description?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          brand?: string | null
          price?: number
          image_url?: string | null
          category?: string | null
          stock_quantity?: number | null
          description?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          full_name: string
          email: string
          phone: string
          address: string
          total_price: number
          order_items: Json
          status: string | null
          user_id: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          full_name: string
          email: string
          phone: string
          address: string
          total_price: number
          order_items: Json
          status?: string | null
          user_id?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          phone?: string
          address?: string
          total_price?: number
          order_items?: Json
          status?: string | null
          user_id?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  T extends keyof (DefaultSchema["Tables"] | DefaultSchema["Views"])
> = DefaultSchema["Tables"][T] extends { Row: infer R } ? R : never

export type TablesInsert<
  T extends keyof DefaultSchema["Tables"]
> = DefaultSchema["Tables"][T] extends { Insert: infer I } ? I : never

export type TablesUpdate<
  T extends keyof DefaultSchema["Tables"]
> = DefaultSchema["Tables"][T] extends { Update: infer U } ? U : never

export type Enums<
  T extends keyof DefaultSchema["Enums"]
> = DefaultSchema["Enums"][T]

export type CompositeTypes<
  T extends keyof DefaultSchema["CompositeTypes"]
> = DefaultSchema["CompositeTypes"][T]
