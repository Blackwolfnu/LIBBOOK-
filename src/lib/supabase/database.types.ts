export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      books: {
        Row: {
          author: string;
          available_copies: number;
          created_at: string;
          id: number;
          library_id: number;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          author: string;
          available_copies?: number;
          created_at?: string;
          id?: never;
          library_id: number;
          title: string;
        };
        Update: {
          author?: string;
          available_copies?: number;
          created_at?: string;
          id?: never;
          library_id?: number;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "books_library_id_fkey";
            columns: ["library_id"];
            isOneToOne: false;
            referencedRelation: "libraries";
            referencedColumns: ["id"];
          },
        ];
      };
      bookings: {
        Row: {
          book_id: number | null;
          booked_at: string;
          ended_at: string | null;
          id: number;
          kind: string;
          library_id: number;
          seat_id: number | null;
          status: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          book_id?: number | null;
          booked_at?: string;
          ended_at?: string | null;
          id?: never;
          kind: string;
          library_id: number;
          seat_id?: number | null;
          status?: string;
          user_id: string;
        };
        Update: {
          book_id?: number | null;
          booked_at?: string;
          ended_at?: string | null;
          id?: never;
          kind?: string;
          library_id?: number;
          seat_id?: number | null;
          status?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_book_id_fkey";
            columns: ["book_id"];
            isOneToOne: false;
            referencedRelation: "books";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_library_id_fkey";
            columns: ["library_id"];
            isOneToOne: false;
            referencedRelation: "libraries";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_seat_id_fkey";
            columns: ["seat_id"];
            isOneToOne: false;
            referencedRelation: "seats";
            referencedColumns: ["id"];
          },
        ];
      };
      libraries: {
        Row: {
          address: string;
          city: string;
          created_at: string;
          id: number;
          latitude: number | null;
          longitude: number | null;
          name: string;
          opening_hours: string;
        };
        ComputedFields: never;
        Insert: {
          address: string;
          city: string;
          created_at?: string;
          id?: never;
          latitude?: number | null;
          longitude?: number | null;
          name: string;
          opening_hours: string;
        };
        Update: {
          address?: string;
          city?: string;
          created_at?: string;
          id?: never;
          latitude?: number | null;
          longitude?: number | null;
          name?: string;
          opening_hours?: string;
        };
        Relationships: [];
      };
      seats: {
        Row: {
          available: boolean;
          created_at: string;
          id: number;
          library_id: number;
          seat_code: string;
        };
        ComputedFields: never;
        Insert: {
          available?: boolean;
          created_at?: string;
          id?: never;
          library_id: number;
          seat_code: string;
        };
        Update: {
          available?: boolean;
          created_at?: string;
          id?: never;
          library_id?: number;
          seat_code?: string;
        };
        Relationships: [
          {
            foreignKeyName: "seats_library_id_fkey";
            columns: ["library_id"];
            isOneToOne: false;
            referencedRelation: "libraries";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      book_library_book: {
        Args: { p_book_id: number; p_library_id: number };
        Returns: Database["public"]["Tables"]["bookings"]["Row"];
      };
      book_library_seat: {
        Args: { p_library_id: number; p_seat_id: number };
        Returns: Database["public"]["Tables"]["bookings"]["Row"];
      };
      end_library_booking: {
        Args: { p_booking_id: number };
        Returns: Database["public"]["Tables"]["bookings"]["Row"];
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
