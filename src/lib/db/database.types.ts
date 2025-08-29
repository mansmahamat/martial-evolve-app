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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      _TeamGroupResources: {
        Row: {
          A: string
          B: string
        }
        Insert: {
          A: string
          B: string
        }
        Update: {
          A?: string
          B?: string
        }
        Relationships: [
          {
            foreignKeyName: "_TeamGroupResources_A_fkey"
            columns: ["A"]
            isOneToOne: false
            referencedRelation: "coach_resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "_TeamGroupResources_B_fkey"
            columns: ["B"]
            isOneToOne: false
            referencedRelation: "team_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      academies: {
        Row: {
          academy_name: string
          address: string | null
          city: string | null
          country: string | null
          created_at: string | null
          description: string | null
          email: string | null
          facebook: string | null
          id: string
          instagram: string | null
          isValid: boolean | null
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          phone: string | null
          updated_at: string | null
          website: string | null
        }
        Insert: {
          academy_name: string
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          facebook?: string | null
          id?: string
          instagram?: string | null
          isValid?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          phone?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          academy_name?: string
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          facebook?: string | null
          id?: string
          instagram?: string | null
          isValid?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          phone?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      academies_disciplines: {
        Row: {
          academy_id: string | null
          created_at: string | null
          description: string | null
          discipline_name: string
          id: string
          level: string | null
        }
        Insert: {
          academy_id?: string | null
          created_at?: string | null
          description?: string | null
          discipline_name: string
          id?: string
          level?: string | null
        }
        Update: {
          academy_id?: string | null
          created_at?: string | null
          description?: string | null
          discipline_name?: string
          id?: string
          level?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academies_disciplines_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      academies_instructors: {
        Row: {
          academy_id: string | null
          belt: string | null
          bio: string | null
          created_at: string | null
          id: string
          name: string
          photo_url: string | null
        }
        Insert: {
          academy_id?: string | null
          belt?: string | null
          bio?: string | null
          created_at?: string | null
          id?: string
          name: string
          photo_url?: string | null
        }
        Update: {
          academy_id?: string | null
          belt?: string | null
          bio?: string | null
          created_at?: string | null
          id?: string
          name?: string
          photo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academies_instructors_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_users: {
        Row: {
          academy_id: string | null
          created_at: string | null
          id: string
          user_id: string | null
        }
        Insert: {
          academy_id?: string | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          academy_id?: string | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academy_users_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      belt_history: {
        Row: {
          belt_rank: string
          created_at: string
          id: string
          instructor: string | null
          notes: string | null
          promotion_date: string
          stripes: number
          updated_at: string
          user_id: string
        }
        Insert: {
          belt_rank: string
          created_at?: string
          id?: string
          instructor?: string | null
          notes?: string | null
          promotion_date: string
          stripes: number
          updated_at?: string
          user_id: string
        }
        Update: {
          belt_rank?: string
          created_at?: string
          id?: string
          instructor?: string | null
          notes?: string | null
          promotion_date?: string
          stripes?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bjj_class_plans: {
        Row: {
          created_at: string | null
          created_by_id: string
          duration: string
          frequency: string
          id: string
          level: string
          locale: string
          notes: string | null
          period: string
          summary: string
          team_id: string
          theme: string
          title: string
          total_classes: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by_id: string
          duration: string
          frequency: string
          id?: string
          level: string
          locale?: string
          notes?: string | null
          period: string
          summary: string
          team_id: string
          theme: string
          title: string
          total_classes: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by_id?: string
          duration?: string
          frequency?: string
          id?: string
          level?: string
          locale?: string
          notes?: string | null
          period?: string
          summary?: string
          team_id?: string
          theme?: string
          title?: string
          total_classes?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bjj_class_plans_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bjj_class_plans_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      bjj_classes: {
        Row: {
          class_number: number
          created_at: string | null
          drill: string
          drill_duration: string
          duration: string
          free_sparring: string
          free_sparring_duration: string
          id: string
          objective: string
          plan_id: string
          specific_sparring: string
          specific_sparring_duration: string
          techniques_duration: string
          tips: string
          title: string
          updated_at: string | null
          warmup: string
          warmup_duration: string
        }
        Insert: {
          class_number: number
          created_at?: string | null
          drill: string
          drill_duration: string
          duration: string
          free_sparring: string
          free_sparring_duration: string
          id?: string
          objective: string
          plan_id: string
          specific_sparring: string
          specific_sparring_duration: string
          techniques_duration: string
          tips: string
          title: string
          updated_at?: string | null
          warmup: string
          warmup_duration: string
        }
        Update: {
          class_number?: number
          created_at?: string | null
          drill?: string
          drill_duration?: string
          duration?: string
          free_sparring?: string
          free_sparring_duration?: string
          id?: string
          objective?: string
          plan_id?: string
          specific_sparring?: string
          specific_sparring_duration?: string
          techniques_duration?: string
          tips?: string
          title?: string
          updated_at?: string | null
          warmup?: string
          warmup_duration?: string
        }
        Relationships: [
          {
            foreignKeyName: "bjj_classes_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "bjj_class_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bjj_classes_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "bjj_class_plans_with_stats"
            referencedColumns: ["id"]
          },
        ]
      }
      bjj_lesson_themes: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          end_date: string
          id: string
          start_date: string
          team_id: string
          title: string
          updated_at: string
        }
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date: string
          id?: string
          start_date: string
          team_id: string
          title: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date?: string
          id?: string
          start_date?: string
          team_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_team"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      bjj_techniques: {
        Row: {
          class_id: string
          created_at: string | null
          id: string
          key_detail: string
          name: string
          steps: Json
          updated_at: string | null
        }
        Insert: {
          class_id: string
          created_at?: string | null
          id?: string
          key_detail: string
          name: string
          steps: Json
          updated_at?: string | null
        }
        Update: {
          class_id?: string
          created_at?: string | null
          id?: string
          key_detail?: string
          name?: string
          steps?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bjj_techniques_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "bjj_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      child_parent_relationships: {
        Row: {
          child_user_id: string
          created_at: string | null
          id: string
          parent_user_id: string
          relationship_type: string | null
          updated_at: string | null
        }
        Insert: {
          child_user_id: string
          created_at?: string | null
          id?: string
          parent_user_id: string
          relationship_type?: string | null
          updated_at?: string | null
        }
        Update: {
          child_user_id?: string
          created_at?: string | null
          id?: string
          parent_user_id?: string
          relationship_type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      coach_resources: {
        Row: {
          created_at: string
          description: string | null
          file_url: string | null
          id: string
          is_public: boolean
          team_id: string | null
          title: string | null
          url: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          is_public?: boolean
          team_id?: string | null
          title?: string | null
          url?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          is_public?: boolean
          team_id?: string | null
          title?: string | null
          url?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_resources_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_resources_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          author_id: string
          content: string
          created_at: string | null
          id: string
          post_id: string
        }
        Insert: {
          author_id: string
          content: string
          created_at?: string | null
          id: string
          post_id: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string | null
          id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      competitions: {
        Row: {
          created_at: string | null
          date: string
          division: string | null
          fights: Json[] | null
          finalResult: string | null
          id: string
          isGi: boolean | null
          location: string | null
          name: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          date: string
          division?: string | null
          fights?: Json[] | null
          finalResult?: string | null
          id?: string
          isGi?: boolean | null
          location?: string | null
          name: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          division?: string | null
          fights?: Json[] | null
          finalResult?: string | null
          id?: string
          isGi?: boolean | null
          location?: string | null
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      competitions_results: {
        Row: {
          created_at: string | null
          display_name: string
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          display_name: string
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_name?: string
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      goals: {
        Row: {
          createdAt: string | null
          endDate: string | null
          id: string
          opponentBeltLevel: string | null
          progress: number | null
          specificTechnique: string | null
          startDate: string | null
          target: number
          timeFrame: number
          type: string | null
          userId: string | null
        }
        Insert: {
          createdAt?: string | null
          endDate?: string | null
          id?: string
          opponentBeltLevel?: string | null
          progress?: number | null
          specificTechnique?: string | null
          startDate?: string | null
          target: number
          timeFrame: number
          type?: string | null
          userId?: string | null
        }
        Update: {
          createdAt?: string | null
          endDate?: string | null
          id?: string
          opponentBeltLevel?: string | null
          progress?: number | null
          specificTechnique?: string | null
          startDate?: string | null
          target?: number
          timeFrame?: number
          type?: string | null
          userId?: string | null
        }
        Relationships: []
      }
      imported_student_belt_history: {
        Row: {
          belt_rank: string
          created_at: string
          id: string
          imported_student_id: string
          instructor: string | null
          notes: string | null
          promotion_date: string
          stripes: number
          updated_at: string
        }
        Insert: {
          belt_rank: string
          created_at?: string
          id?: string
          imported_student_id: string
          instructor?: string | null
          notes?: string | null
          promotion_date: string
          stripes: number
          updated_at?: string
        }
        Update: {
          belt_rank?: string
          created_at?: string
          id?: string
          imported_student_id?: string
          instructor?: string | null
          notes?: string | null
          promotion_date?: string
          stripes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "imported_student_belt_history_imported_student_id_fkey"
            columns: ["imported_student_id"]
            isOneToOne: false
            referencedRelation: "imported_students"
            referencedColumns: ["id"]
          },
        ]
      }
      imported_students: {
        Row: {
          age: number | null
          belt: string | null
          created_at: string | null
          email: string
          first_joining_date: string | null
          first_name: string
          gender: string | null
          id: string
          is_paid: boolean | null
          isKid: boolean | null
          joining_date: string | null
          last_name: string
          last_payment_date: string | null
          payment_amount: number | null
          payment_notes: string | null
          payment_valid_until: string | null
          status: string | null
          team_id: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          age?: number | null
          belt?: string | null
          created_at?: string | null
          email: string
          first_joining_date?: string | null
          first_name: string
          gender?: string | null
          id?: string
          is_paid?: boolean | null
          isKid?: boolean | null
          joining_date?: string | null
          last_name: string
          last_payment_date?: string | null
          payment_amount?: number | null
          payment_notes?: string | null
          payment_valid_until?: string | null
          status?: string | null
          team_id: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          age?: number | null
          belt?: string | null
          created_at?: string | null
          email?: string
          first_joining_date?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          is_paid?: boolean | null
          isKid?: boolean | null
          joining_date?: string | null
          last_name?: string
          last_payment_date?: string | null
          payment_amount?: number | null
          payment_notes?: string | null
          payment_valid_until?: string | null
          status?: string | null
          team_id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_team"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      mental_coaching_sessions: {
        Row: {
          ai_response: string
          created_at: string
          createdAt: string | null
          event_date: string
          event_name: string
          id: string
          mental_challenges: string
          preferred_techniques: string[]
          specific_goals: string
          user_id: string
        }
        Insert: {
          ai_response: string
          created_at?: string
          createdAt?: string | null
          event_date: string
          event_name: string
          id?: string
          mental_challenges: string
          preferred_techniques: string[]
          specific_goals: string
          user_id: string
        }
        Update: {
          ai_response?: string
          created_at?: string
          createdAt?: string | null
          event_date?: string
          event_name?: string
          id?: string
          mental_challenges?: string
          preferred_techniques?: string[]
          specific_goals?: string
          user_id?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          id: string
          tableData: Json | null
          text: string
          timestamp: string | null
          userId: string | null
        }
        Insert: {
          id?: string
          tableData?: Json | null
          text: string
          timestamp?: string | null
          userId?: string | null
        }
        Update: {
          id?: string
          tableData?: Json | null
          text?: string
          timestamp?: string | null
          userId?: string | null
        }
        Relationships: []
      }
      one_time_product_usages: {
        Row: {
          created_at: string | null
          id: string
          product_id: string
          team_id: string | null
          used: boolean
          used_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          product_id: string
          team_id?: string | null
          used?: boolean
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          product_id?: string
          team_id?: string | null
          used?: boolean
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "one_time_product_usages_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "one_time_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "one_time_product_usages_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      one_time_products: {
        Row: {
          active: boolean | null
          amount: number
          created_at: string | null
          currency: string
          description: string | null
          id: string
          metadata: Json | null
          name: string
          quantity: number | null
          stripe_price_id: string
          stripe_product_id: string
          team_id: string
          updated_at: string | null
        }
        Insert: {
          active?: boolean | null
          amount: number
          created_at?: string | null
          currency?: string
          description?: string | null
          id?: string
          metadata?: Json | null
          name: string
          quantity?: number | null
          stripe_price_id: string
          stripe_product_id: string
          team_id: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          amount?: number
          created_at?: string | null
          currency?: string
          description?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          quantity?: number | null
          stripe_price_id?: string
          stripe_product_id?: string
          team_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_team"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      parents: {
        Row: {
          created_at: string | null
          id: string
          parent_email: string
          parent_name: string
          parent_phone: string | null
          relationship: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          parent_email: string
          parent_name: string
          parent_phone?: string | null
          relationship?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          parent_email?: string
          parent_name?: string
          parent_phone?: string | null
          relationship?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      payment_notification_logs: {
        Row: {
          days_until_expiry: number | null
          email: string | null
          id: number
          notification_sent_at: string | null
          payment_valid_until: string | null
          user_id: string | null
        }
        Insert: {
          days_until_expiry?: number | null
          email?: string | null
          id?: number
          notification_sent_at?: string | null
          payment_valid_until?: string | null
          user_id?: string | null
        }
        Update: {
          days_until_expiry?: number | null
          email?: string | null
          id?: number
          notification_sent_at?: string | null
          payment_valid_until?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      posts: {
        Row: {
          author_id: string
          content: string
          created_at: string | null
          id: string
          isPinned: boolean | null
          photo_url: string | null
          team_id: string
        }
        Insert: {
          author_id: string
          content: string
          created_at?: string | null
          id: string
          isPinned?: boolean | null
          photo_url?: string | null
          team_id: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string | null
          id?: string
          isPinned?: boolean | null
          photo_url?: string | null
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      promotion_rules: {
        Row: {
          belt_rank: string
          created_at: string | null
          id: string
          is_belt_promotion: boolean | null
          min_classes: number
          next_stripe: number | null
          team_id: string | null
          updated_at: string | null
        }
        Insert: {
          belt_rank: string
          created_at?: string | null
          id?: string
          is_belt_promotion?: boolean | null
          min_classes: number
          next_stripe?: number | null
          team_id?: string | null
          updated_at?: string | null
        }
        Update: {
          belt_rank?: string
          created_at?: string | null
          id?: string
          is_belt_promotion?: boolean | null
          min_classes?: number
          next_stripe?: number | null
          team_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promotion_rules_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          post_id: string
          user_id?: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_connected_customers: {
        Row: {
          connected_customer_id: string
          created_at: string
          id: string
          platform_customer_id: string
          team_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          connected_customer_id: string
          created_at: string
          id?: string
          platform_customer_id: string
          team_id: string
          updated_at: string
          user_id: string
        }
        Update: {
          connected_customer_id?: string
          created_at?: string
          id?: string
          platform_customer_id?: string
          team_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_connected_customers_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      student_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          imported_student_id: string | null
          metadata: Json | null
          payment_date: string
          product_id: string | null
          status: string
          stripe_account_id: string | null
          stripe_checkout_id: string | null
          stripe_customer_id: string | null
          stripe_payment_id: string | null
          team_id: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          imported_student_id?: string | null
          metadata?: Json | null
          payment_date?: string
          product_id?: string | null
          status?: string
          stripe_account_id?: string | null
          stripe_checkout_id?: string | null
          stripe_customer_id?: string | null
          stripe_payment_id?: string | null
          team_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          imported_student_id?: string | null
          metadata?: Json | null
          payment_date?: string
          product_id?: string | null
          status?: string
          stripe_account_id?: string | null
          stripe_checkout_id?: string | null
          stripe_customer_id?: string | null
          stripe_payment_id?: string | null
          team_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_payments_imported_student_id_fkey"
            columns: ["imported_student_id"]
            isOneToOne: false
            referencedRelation: "imported_students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_payments_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "one_time_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_payments_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      student_subscriptions: {
        Row: {
          amount: number
          cancel_at: string | null
          canceled_at: string | null
          created_at: string
          currency: string
          current_period_end: string
          current_period_start: string
          id: string
          imported_student_id: string | null
          interval: string
          metadata: Json | null
          plan_id: string
          price_id: string
          status: string
          stripe_account_id: string | null
          stripe_customer_id: string
          team_id: string
          updated_at: string
          user_team_settings_id: string | null
        }
        Insert: {
          amount: number
          cancel_at?: string | null
          canceled_at?: string | null
          created_at?: string
          currency: string
          current_period_end: string
          current_period_start: string
          id: string
          imported_student_id?: string | null
          interval: string
          metadata?: Json | null
          plan_id: string
          price_id: string
          status: string
          stripe_account_id?: string | null
          stripe_customer_id: string
          team_id: string
          updated_at?: string
          user_team_settings_id?: string | null
        }
        Update: {
          amount?: number
          cancel_at?: string | null
          canceled_at?: string | null
          created_at?: string
          currency?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          imported_student_id?: string | null
          interval?: string
          metadata?: Json | null
          plan_id?: string
          price_id?: string
          status?: string
          stripe_account_id?: string | null
          stripe_customer_id?: string
          team_id?: string
          updated_at?: string
          user_team_settings_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_subscriptions_imported_student_id_fkey"
            columns: ["imported_student_id"]
            isOneToOne: false
            referencedRelation: "imported_students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_subscriptions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_subscriptions_user_team_settings_id_fkey"
            columns: ["user_team_settings_id"]
            isOneToOne: false
            referencedRelation: "user_settings"
            referencedColumns: ["user_id"]
          },
        ]
      }
      Subscription: {
        Row: {
          customerId: string
          id: string
          nextPaymentDate: string | null
          planId: string
          status: Database["public"]["Enums"]["SubscriptionStatus"]
          teamId: string
          variantId: string
        }
        Insert: {
          customerId: string
          id: string
          nextPaymentDate?: string | null
          planId: string
          status: Database["public"]["Enums"]["SubscriptionStatus"]
          teamId: string
          variantId: string
        }
        Update: {
          customerId?: string
          id?: string
          nextPaymentDate?: string | null
          planId?: string
          status?: Database["public"]["Enums"]["SubscriptionStatus"]
          teamId?: string
          variantId?: string
        }
        Relationships: [
          {
            foreignKeyName: "Subscription_teamId_fkey"
            columns: ["teamId"]
            isOneToOne: true
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      Team: {
        Row: {
          avatarUrl: string | null
          id: string
          name: string
          stripe_account_id: string | null
        }
        Insert: {
          avatarUrl?: string | null
          id: string
          name: string
          stripe_account_id?: string | null
        }
        Update: {
          avatarUrl?: string | null
          id?: string
          name?: string
          stripe_account_id?: string | null
        }
        Relationships: []
      }
      team_class_attendance: {
        Row: {
          checked_in: boolean | null
          checked_in_at: string | null
          class_id: string | null
          created_at: string | null
          date: string
          id: string
          status: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          checked_in?: boolean | null
          checked_in_at?: string | null
          class_id?: string | null
          created_at?: string | null
          date: string
          id?: string
          status: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          checked_in?: boolean | null
          checked_in_at?: string | null
          class_id?: string | null
          created_at?: string | null
          date?: string
          id?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_class_attendance_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "team_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      team_class_exceptions: {
        Row: {
          created_at: string
          date: string
          id: string
          reason: string | null
          status: Database["public"]["Enums"]["TrainingStatus"]
          team_class_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date: string
          id?: string
          reason?: string | null
          status: Database["public"]["Enums"]["TrainingStatus"]
          team_class_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          reason?: string | null
          status?: Database["public"]["Enums"]["TrainingStatus"]
          team_class_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_class_exceptions_team_class_id_fkey"
            columns: ["team_class_id"]
            isOneToOne: false
            referencedRelation: "team_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      team_classes: {
        Row: {
          age_group: string
          coach_name: string | null
          color: string | null
          created_at: string | null
          day_of_week: number
          end_time: string
          group_name: string | null
          id: string
          recurrence: string | null
          start_time: string
          status: string | null
          team_id: string | null
          title: string
          type: string
          updated_at: string | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          age_group: string
          coach_name?: string | null
          color?: string | null
          created_at?: string | null
          day_of_week: number
          end_time: string
          group_name?: string | null
          id?: string
          recurrence?: string | null
          start_time: string
          status?: string | null
          team_id?: string | null
          title: string
          type: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          age_group?: string
          coach_name?: string | null
          color?: string | null
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          group_name?: string | null
          id?: string
          recurrence?: string | null
          start_time?: string
          status?: string | null
          team_id?: string | null
          title?: string
          type?: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_classes_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      team_group_members: {
        Row: {
          added_at: string | null
          added_by: string | null
          group_id: string
          id: string
          user_id: string | null
        }
        Insert: {
          added_at?: string | null
          added_by?: string | null
          group_id: string
          id?: string
          user_id?: string | null
        }
        Update: {
          added_at?: string | null
          added_by?: string | null
          group_id?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "team_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      team_group_resources: {
        Row: {
          created_at: string
          group_id: string
          id: string
          resource_id: string
        }
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          resource_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          resource_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_group_resources_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "team_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_group_resources_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "coach_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      team_groups: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          name: string
          team_id: string
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          team_id: string
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          team_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_groups_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      TeamInvitation: {
        Row: {
          createdAt: string
          email: string
          expiresAt: string
          id: string
          role: Database["public"]["Enums"]["TeamMemberRole"]
          teamId: string
        }
        Insert: {
          createdAt?: string
          email: string
          expiresAt: string
          id: string
          role?: Database["public"]["Enums"]["TeamMemberRole"]
          teamId: string
        }
        Update: {
          createdAt?: string
          email?: string
          expiresAt?: string
          id?: string
          role?: Database["public"]["Enums"]["TeamMemberRole"]
          teamId?: string
        }
        Relationships: [
          {
            foreignKeyName: "TeamInvitation_teamId_fkey"
            columns: ["teamId"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      TeamMembership: {
        Row: {
          id: string
          isCreator: boolean
          role: Database["public"]["Enums"]["TeamMemberRole"]
          teamId: string
          userId: string
        }
        Insert: {
          id: string
          isCreator?: boolean
          role?: Database["public"]["Enums"]["TeamMemberRole"]
          teamId: string
          userId: string
        }
        Update: {
          id?: string
          isCreator?: boolean
          role?: Database["public"]["Enums"]["TeamMemberRole"]
          teamId?: string
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "TeamMembership_teamId_fkey"
            columns: ["teamId"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "TeamMembership_userId_fkey"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      technique_interactions: {
        Row: {
          created_at: string | null
          has_tried: boolean | null
          id: string
          is_favorite: boolean | null
          notes: string | null
          user_id: string | null
          video_id: string | null
        }
        Insert: {
          created_at?: string | null
          has_tried?: boolean | null
          id?: string
          is_favorite?: boolean | null
          notes?: string | null
          user_id?: string | null
          video_id?: string | null
        }
        Update: {
          created_at?: string | null
          has_tried?: boolean | null
          id?: string
          is_favorite?: boolean | null
          notes?: string | null
          user_id?: string | null
          video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "technique_interactions_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "technique_videos"
            referencedColumns: ["id"]
          },
        ]
      }
      technique_videos: {
        Row: {
          created_at: string | null
          description: string | null
          difficulty_level: string | null
          id: string
          last_featured_at: string | null
          times_featured: number | null
          title: string
          youtube_url: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          difficulty_level?: string | null
          id?: string
          last_featured_at?: string | null
          times_featured?: number | null
          title: string
          youtube_url: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          difficulty_level?: string | null
          id?: string
          last_featured_at?: string | null
          times_featured?: number | null
          title?: string
          youtube_url?: string
        }
        Relationships: []
      }
      Theme: {
        Row: {
          createdAt: string | null
          description: string | null
          id: string
          name: string
          organizationId: string
          updatedAt: string | null
        }
        Insert: {
          createdAt?: string | null
          description?: string | null
          id?: string
          name: string
          organizationId: string
          updatedAt?: string | null
        }
        Update: {
          createdAt?: string | null
          description?: string | null
          id?: string
          name?: string
          organizationId?: string
          updatedAt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Theme_organizationId_fkey"
            columns: ["organizationId"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
      training_programs: {
        Row: {
          class_id: string | null
          createdAt: string | null
          date: string | null
          id: string
          isPublic: boolean | null
          notes: string | null
          sections: Json | null
          team_id: string | null
          updatedAt: string | null
          user_id: string | null
        }
        Insert: {
          class_id?: string | null
          createdAt?: string | null
          date?: string | null
          id?: string
          isPublic?: boolean | null
          notes?: string | null
          sections?: Json | null
          team_id?: string | null
          updatedAt?: string | null
          user_id?: string | null
        }
        Update: {
          class_id?: string | null
          createdAt?: string | null
          date?: string | null
          id?: string
          isPublic?: boolean | null
          notes?: string | null
          sections?: Json | null
          team_id?: string | null
          updatedAt?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_programs_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "team_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_programs_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_programs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      training_sessions: {
        Row: {
          ai_analysis: string | null
          caloriesBurned: number | null
          created_at: string | null
          date: string
          feeling: number | null
          gym: string | null
          id: string
          notes: string | null
          opponentBelts: string[] | null
          roundDurations: number[] | null
          roundsRolled: number | null
          submissions: Json[] | null
          takedowns: Json[] | null
          taps: Json[] | null
          totalRounds: number | null
          trainingDuration: number | null
          type: string
          userId: string
        }
        Insert: {
          ai_analysis?: string | null
          caloriesBurned?: number | null
          created_at?: string | null
          date: string
          feeling?: number | null
          gym?: string | null
          id?: string
          notes?: string | null
          opponentBelts?: string[] | null
          roundDurations?: number[] | null
          roundsRolled?: number | null
          submissions?: Json[] | null
          takedowns?: Json[] | null
          taps?: Json[] | null
          totalRounds?: number | null
          trainingDuration?: number | null
          type: string
          userId?: string
        }
        Update: {
          ai_analysis?: string | null
          caloriesBurned?: number | null
          created_at?: string | null
          date?: string
          feeling?: number | null
          gym?: string | null
          id?: string
          notes?: string | null
          opponentBelts?: string[] | null
          roundDurations?: number[] | null
          roundsRolled?: number | null
          submissions?: Json[] | null
          takedowns?: Json[] | null
          taps?: Json[] | null
          totalRounds?: number | null
          trainingDuration?: number | null
          type?: string
          userId?: string
        }
        Relationships: []
      }
      training_templates: {
        Row: {
          createdAt: string
          id: string
          isPublic: boolean
          name: string
          notes: string | null
          sections: Json
          teamId: string
          updatedAt: string
          userId: string
        }
        Insert: {
          createdAt?: string
          id: string
          isPublic?: boolean
          name: string
          notes?: string | null
          sections: Json
          teamId: string
          updatedAt: string
          userId: string
        }
        Update: {
          createdAt?: string
          id?: string
          isPublic?: boolean
          name?: string
          notes?: string | null
          sections?: Json
          teamId?: string
          updatedAt?: string
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_team"
            columns: ["teamId"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_user"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      trainings: {
        Row: {
          authorId: string
          createdAt: string | null
          date: string
          endTime: string
          frequency: string | null
          id: string
          isRecurring: boolean | null
          level: string | null
          name: string
          notes: string | null
          organizationId: string | null
          recurringDurationType: string | null
          recurringDurationWeeks: number | null
          recurringEndDate: string | null
          sections: Json[] | null
          startTime: string
          themeId: string | null
          updatedAt: string | null
          weekDays: string[] | null
        }
        Insert: {
          authorId: string
          createdAt?: string | null
          date: string
          endTime: string
          frequency?: string | null
          id?: string
          isRecurring?: boolean | null
          level?: string | null
          name: string
          notes?: string | null
          organizationId?: string | null
          recurringDurationType?: string | null
          recurringDurationWeeks?: number | null
          recurringEndDate?: string | null
          sections?: Json[] | null
          startTime: string
          themeId?: string | null
          updatedAt?: string | null
          weekDays?: string[] | null
        }
        Update: {
          authorId?: string
          createdAt?: string | null
          date?: string
          endTime?: string
          frequency?: string | null
          id?: string
          isRecurring?: boolean | null
          level?: string | null
          name?: string
          notes?: string | null
          organizationId?: string | null
          recurringDurationType?: string | null
          recurringDurationWeeks?: number | null
          recurringEndDate?: string | null
          sections?: Json[] | null
          startTime?: string
          themeId?: string | null
          updatedAt?: string | null
          weekDays?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "trainings_authorId_fkey"
            columns: ["authorId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trainings_organizationId_fkey"
            columns: ["organizationId"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trainings_themeId_fkey"
            columns: ["themeId"]
            isOneToOne: false
            referencedRelation: "Theme"
            referencedColumns: ["id"]
          },
        ]
      }
      trainingSection: {
        Row: {
          createdAt: string
          details: Json
          duration: number
          id: string
          trainingId: string
          type: string
          updatedAt: string
        }
        Insert: {
          createdAt?: string
          details: Json
          duration: number
          id?: string
          trainingId: string
          type: string
          updatedAt?: string
        }
        Update: {
          createdAt?: string
          details?: Json
          duration?: number
          id?: string
          trainingId?: string
          type?: string
          updatedAt?: string
        }
        Relationships: [
          {
            foreignKeyName: "TrainingSection_trainingId_fkey"
            columns: ["trainingId"]
            isOneToOne: false
            referencedRelation: "trainings"
            referencedColumns: ["id"]
          },
        ]
      }
      User: {
        Row: {
          avatarUrl: string | null
          createdAt: string
          email: string
          emailVerified: boolean
          hashedPassword: string | null
          id: string
          name: string | null
          onboardingComplete: boolean
          role: Database["public"]["Enums"]["UserRole"]
        }
        Insert: {
          avatarUrl?: string | null
          createdAt?: string
          email: string
          emailVerified?: boolean
          hashedPassword?: string | null
          id: string
          name?: string | null
          onboardingComplete?: boolean
          role?: Database["public"]["Enums"]["UserRole"]
        }
        Update: {
          avatarUrl?: string | null
          createdAt?: string
          email?: string
          emailVerified?: boolean
          hashedPassword?: string | null
          id?: string
          name?: string | null
          onboardingComplete?: boolean
          role?: Database["public"]["Enums"]["UserRole"]
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          age: number | null
          belt: string | null
          city: string | null
          country: string | null
          created_at: string | null
          experience: number | null
          facebook_handle: string | null
          first_name: string | null
          gender: string | null
          goals: string[] | null
          id: string
          instagram_handle: string | null
          is_child_account: boolean | null
          is_paid: boolean | null
          isKid: boolean | null
          isOnboarding: boolean | null
          last_name: string | null
          last_payment_date: string | null
          latitude: number | null
          longitude: number | null
          martial_art: string[] | null
          onesignal_player_id: string | null
          parent_user_id: string | null
          payment_valid_until: string | null
          profile_pic_url: string | null
          profilePicUri: string | null
          stripe_customer_id: string | null
          tiktok_handle: string | null
          twitter_handle: string | null
          updated_at: string | null
          user_id: string
          username: string | null
          weight: number | null
        }
        Insert: {
          age?: number | null
          belt?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          experience?: number | null
          facebook_handle?: string | null
          first_name?: string | null
          gender?: string | null
          goals?: string[] | null
          id?: string
          instagram_handle?: string | null
          is_child_account?: boolean | null
          is_paid?: boolean | null
          isKid?: boolean | null
          isOnboarding?: boolean | null
          last_name?: string | null
          last_payment_date?: string | null
          latitude?: number | null
          longitude?: number | null
          martial_art?: string[] | null
          onesignal_player_id?: string | null
          parent_user_id?: string | null
          payment_valid_until?: string | null
          profile_pic_url?: string | null
          profilePicUri?: string | null
          stripe_customer_id?: string | null
          tiktok_handle?: string | null
          twitter_handle?: string | null
          updated_at?: string | null
          user_id?: string
          username?: string | null
          weight?: number | null
        }
        Update: {
          age?: number | null
          belt?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          experience?: number | null
          facebook_handle?: string | null
          first_name?: string | null
          gender?: string | null
          goals?: string[] | null
          id?: string
          instagram_handle?: string | null
          is_child_account?: boolean | null
          is_paid?: boolean | null
          isKid?: boolean | null
          isOnboarding?: boolean | null
          last_name?: string | null
          last_payment_date?: string | null
          latitude?: number | null
          longitude?: number | null
          martial_art?: string[] | null
          onesignal_player_id?: string | null
          parent_user_id?: string | null
          payment_valid_until?: string | null
          profile_pic_url?: string | null
          profilePicUri?: string | null
          stripe_customer_id?: string | null
          tiktok_handle?: string | null
          twitter_handle?: string | null
          updated_at?: string | null
          user_id?: string
          username?: string | null
          weight?: number | null
        }
        Relationships: []
      }
      user_team_settings: {
        Row: {
          belt: string | null
          created_at: string | null
          goals: string[] | null
          id: string
          is_paid: boolean | null
          last_payment_date: string | null
          payment_amount: number | null
          payment_currency: string | null
          payment_notes: string | null
          payment_valid_until: string | null
          subscription_id: string | null
          subscription_status: string | null
          team_approval: boolean | null
          team_id: string | null
          updated_at: string | null
          user_id: string | null
          user_settings_id: string | null
          weight: number | null
        }
        Insert: {
          belt?: string | null
          created_at?: string | null
          goals?: string[] | null
          id?: string
          is_paid?: boolean | null
          last_payment_date?: string | null
          payment_amount?: number | null
          payment_currency?: string | null
          payment_notes?: string | null
          payment_valid_until?: string | null
          subscription_id?: string | null
          subscription_status?: string | null
          team_approval?: boolean | null
          team_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_settings_id?: string | null
          weight?: number | null
        }
        Update: {
          belt?: string | null
          created_at?: string | null
          goals?: string[] | null
          id?: string
          is_paid?: boolean | null
          last_payment_date?: string | null
          payment_amount?: number | null
          payment_currency?: string | null
          payment_notes?: string | null
          payment_valid_until?: string | null
          subscription_id?: string | null
          subscription_status?: string | null
          team_approval?: boolean | null
          team_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_settings_id?: string | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_team_settings_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_team_settings_user_settings_id_fkey"
            columns: ["user_settings_id"]
            isOneToOne: false
            referencedRelation: "user_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      UserOauthAccount: {
        Row: {
          id: string
          providerId: string
          providerUserId: string
          userId: string
        }
        Insert: {
          id: string
          providerId: string
          providerUserId: string
          userId: string
        }
        Update: {
          id?: string
          providerId?: string
          providerUserId?: string
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "UserOauthAccount_userId_fkey"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      UserOneTimePassword: {
        Row: {
          code: string
          expires: string
          id: string
          identifier: string
          type: Database["public"]["Enums"]["UserOneTimePasswordType"]
          userId: string
        }
        Insert: {
          code: string
          expires: string
          id: string
          identifier: string
          type: Database["public"]["Enums"]["UserOneTimePasswordType"]
          userId: string
        }
        Update: {
          code?: string
          expires?: string
          id?: string
          identifier?: string
          type?: Database["public"]["Enums"]["UserOneTimePasswordType"]
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "UserOneTimePassword_userId_fkey"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      UserSession: {
        Row: {
          expiresAt: string
          id: string
          impersonatorId: string | null
          userId: string
        }
        Insert: {
          expiresAt: string
          id: string
          impersonatorId?: string | null
          userId: string
        }
        Update: {
          expiresAt?: string
          id?: string
          impersonatorId?: string | null
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "UserSession_userId_fkey"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      UserVerificationToken: {
        Row: {
          expires: string
          id: string
          userId: string
        }
        Insert: {
          expires: string
          id: string
          userId: string
        }
        Update: {
          expires?: string
          id?: string
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: "UserVerificationToken_userId_fkey"
            columns: ["userId"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      weight_entries: {
        Row: {
          created_at: string | null
          date: string | null
          id: string
          updated_at: string | null
          user_id: string | null
          weight: number
        }
        Insert: {
          created_at?: string | null
          date?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string | null
          weight: number
        }
        Update: {
          created_at?: string | null
          date?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string | null
          weight?: number
        }
        Relationships: []
      }
      youtube_videos: {
        Row: {
          created_at: string
          description: string | null
          id: string
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          user_id: string
          video_url: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
          video_url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
          video_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      bjj_class_plans_with_stats: {
        Row: {
          actual_classes_count: number | null
          created_at: string | null
          created_by_email: string | null
          created_by_id: string | null
          created_by_name: string | null
          duration: string | null
          frequency: string | null
          id: string | null
          level: string | null
          locale: string | null
          notes: string | null
          period: string | null
          summary: string | null
          team_id: string | null
          team_name: string | null
          theme: string | null
          title: string | null
          total_classes: number | null
          total_techniques_count: number | null
          updated_at: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bjj_class_plans_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bjj_class_plans_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "Team"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      debug_get_most_sessions: {
        Args: { country_filter?: string; days?: number }
        Returns: {
          country: string
          debug_end_date: string
          debug_filtered_sessions: number
          debug_start_date: string
          debug_total_sessions: number
          debug_total_users: number
          session_count: number
          userid: string
          username: string
        }[]
      }
      delete_user_data: {
        Args: { user_id_input: string }
        Returns: undefined
      }
      diagnose_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: {
          session_count: number
          step: string
          user_country: string
          user_id: string
          user_name: string
        }[]
      }
      get_all_time_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: {
          session_count: number
          user_id: string
          username: string
        }[]
      }
      get_complete_bjj_class_plan: {
        Args: { plan_id_param: string }
        Returns: Json
      }
      get_last_30_days_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: {
          session_count: number
          user_id: string
          username: string
        }[]
      }
      get_leaderboard: {
        Args:
          | Record<PropertyKey, never>
          | { p_country?: string; p_days?: number; p_limit?: number }
        Returns: {
          country: string
          session_count: number
          user_id: string
          username: string
        }[]
      }
      get_least_taps: {
        Args: { country_filter?: string; time_range?: string }
        Returns: {
          country: string
          debug_date_range: string
          debug_total_taps: number
          debug_total_users: number
          debug_user_info: Json
          tap_count: number
          userid: string
          username: string
        }[]
      }
      get_least_taps_30_days: {
        Args: { country_filter?: string }
        Returns: {
          avg_taps: number
          country: string
          userid: string
          username: string
        }[]
      }
      get_least_taps_all_time: {
        Args: { country_filter?: string }
        Returns: {
          avg_taps: number
          country: string
          userid: string
          username: string
        }[]
      }
      get_most_sessions: {
        Args:
          | { country_filter?: string }
          | { country_filter?: string; time_range?: string }
        Returns: {
          country: string
          debug_date_range: string
          debug_total_sessions: number
          debug_total_users: number
          debug_user_session_info: Json
          session_count: number
          userid: string
          username: string
        }[]
      }
      get_most_sessions_30_days: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          session_count: number
          userid: string
          username: string
        }[]
      }
      get_most_sessions_all_time: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          session_count: number
          userid: string
          username: string
        }[]
      }
      get_most_submissions: {
        Args: { country_filter?: string; time_range?: string }
        Returns: {
          country: string
          debug_date_range: string
          debug_total_submissions: number
          debug_total_users: number
          debug_user_info: Json
          submission_count: number
          userid: string
          username: string
        }[]
      }
      get_most_submissions_30_days: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          submission_count: number
          userid: string
          username: string
        }[]
      }
      get_most_submissions_all_time: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          submission_count: number
          userid: string
          username: string
        }[]
      }
      get_most_takedowns: {
        Args: { country_filter?: string; time_range?: string }
        Returns: {
          country: string
          debug_date_range: string
          debug_total_takedowns: number
          debug_total_users: number
          debug_user_info: Json
          takedown_count: number
          userid: string
          username: string
        }[]
      }
      get_most_takedowns_30_days: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          takedown_count: number
          userid: string
          username: string
        }[]
      }
      get_most_takedowns_all_time: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          takedown_count: number
          userid: string
          username: string
        }[]
      }
      get_team_schedule_with_users: {
        Args: { team_id_param: string }
        Returns: Json
      }
      get_team_schedule_with_users_by_date: {
        Args: { date_from?: string; date_to?: string; team_id_param: string }
        Returns: Json
      }
      get_team_schedule_with_users_minimal: {
        Args: { team_id_param: string }
        Returns: Json
      }
      get_training_leaderboard: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          session_count: number
          submission_count: number
          tap_count: number
          userid: string
          username: string
        }[]
      }
      get_users_and_sessions: {
        Args: { country_filter?: string }
        Returns: {
          country: string
          session_date: string
          session_id: string
          user_id: string
          username: string
        }[]
      }
      log_expiring_payments: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      update_expired_payments: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      competition_result: "first" | "second" | "third" | "noClassement"
      import_status: "PENDING" | "REGISTERED" | "INVITED"
      recurrence: "weekly" | "biweekly" | "monthly" | "none"
      SubscriptionStatus:
        | "TRIALING"
        | "ACTIVE"
        | "PAUSED"
        | "CANCELED"
        | "PAST_DUE"
        | "UNPAID"
        | "INCOMPLETE"
        | "EXPIRED"
      TeamMemberRole: "MEMBER" | "OWNER"
      training_status: "active" | "paused" | "canceled"
      TrainingStatus: "active" | "paused" | "canceled" | "rescheduled"
      UserOneTimePasswordType: "SIGNUP" | "LOGIN" | "PASSWORD_RESET"
      UserRole: "USER" | "ADMIN"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      competition_result: ["first", "second", "third", "noClassement"],
      import_status: ["PENDING", "REGISTERED", "INVITED"],
      recurrence: ["weekly", "biweekly", "monthly", "none"],
      SubscriptionStatus: [
        "TRIALING",
        "ACTIVE",
        "PAUSED",
        "CANCELED",
        "PAST_DUE",
        "UNPAID",
        "INCOMPLETE",
        "EXPIRED",
      ],
      TeamMemberRole: ["MEMBER", "OWNER"],
      training_status: ["active", "paused", "canceled"],
      TrainingStatus: ["active", "paused", "canceled", "rescheduled"],
      UserOneTimePasswordType: ["SIGNUP", "LOGIN", "PASSWORD_RESET"],
      UserRole: ["USER", "ADMIN"],
    },
  },
} as const
