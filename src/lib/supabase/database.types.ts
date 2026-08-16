export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; phone: string | null; email: string | null; avatar_url: string | null; preferred_language: string | null; created_at: string; updated_at: string };
        Insert: { id: string; full_name?: string | null; phone?: string | null; email?: string | null; avatar_url?: string | null; preferred_language?: string | null };
        Update: { full_name?: string | null; email?: string | null; avatar_url?: string | null; preferred_language?: string | null };
      };
      addresses: {
        Row: { id: string; user_id: string; label: string; contact_name: string; phone: string; address_line_1: string; address_line_2: string | null; area: string | null; landmark: string | null; city_id: string | null; state: string; pincode: string; latitude: number | null; longitude: number | null; is_default: boolean; created_at: string; updated_at: string };
        Insert: { user_id: string; label?: string; contact_name: string; phone: string; address_line_1: string; address_line_2?: string | null; area?: string | null; landmark?: string | null; city_id?: string | null; state: string; pincode: string; is_default?: boolean };
        Update: Partial<Database["public"]["Tables"]["addresses"]["Insert"]>;
      };
      cities: { Row: { id: string; name: string; slug: string; state: string; country: string; is_active: boolean; created_at: string }; Insert: never; Update: never };
      service_areas: { Row: { id: string; city_id: string; name: string; slug: string; pincode: string; is_active: boolean; created_at: string }; Insert: never; Update: never };
      service_categories: { Row: { id: string; name: string; slug: string; description: string | null; icon: string | null; image_url: string | null; sort_order: number; is_active: boolean; created_at: string; updated_at: string }; Insert: never; Update: never };
      services: { Row: { id: string; category_id: string; name: string; slug: string; short_description: string | null; description: string | null; thumbnail_url: string | null; is_active: boolean; is_featured: boolean; sort_order: number; created_at: string; updated_at: string }; Insert: never; Update: never };
      service_packages: { Row: { id: string; service_id: string; name: string; slug: string; short_description: string | null; description: string | null; base_price_paise: number; discounted_price_paise: number | null; duration_minutes: number; warranty_days: number; is_active: boolean; is_popular: boolean; sort_order: number; created_at: string; updated_at: string }; Insert: never; Update: never };
      service_area_packages: { Row: { id: string; service_area_id: string; package_id: string; price_paise: number; discounted_price_paise: number | null; is_available: boolean; created_at: string; updated_at: string }; Insert: never; Update: never };
      service_slots: { Row: { id: string; service_area_id: string; date: string; start_time: string; end_time: string; capacity: number; booked_count: number; is_active: boolean; created_at: string; updated_at: string }; Insert: never; Update: never };
      coupons: { Row: { id: string; code: string; discount_type: "flat" | "percent"; discount_value: number; minimum_order_paise: number; maximum_discount_paise: number | null; starts_at: string; expires_at: string | null; usage_limit: number | null; usage_count: number; is_active: boolean; created_at: string; updated_at: string }; Insert: never; Update: never };
      bookings: {
        Row: { id: string; booking_number: string; customer_id: string; address_id: string; service_area_id: string; scheduled_date: string; slot_id: string; status: Database["public"]["Enums"]["booking_status"]; subtotal_paise: number; discount_paise: number; tax_paise: number; total_paise: number; payment_method: string; payment_status: Database["public"]["Enums"]["payment_status"]; customer_notes: string | null; created_at: string; updated_at: string; cancelled_at: string | null; cancellation_reason: string | null };
        Insert: never;
        Update: never;
      };
      booking_items: { Row: { id: string; booking_id: string; package_id: string; service_name_snapshot: string; package_name_snapshot: string; quantity: number; unit_price_paise: number; discount_paise: number; total_paise: number; duration_minutes: number; created_at: string }; Insert: never; Update: never };
      booking_status_history: { Row: { id: string; booking_id: string; status: Database["public"]["Enums"]["booking_status"]; note: string | null; created_at: string }; Insert: never; Update: never };
      booking_attachments: { Row: { id: string; booking_id: string; customer_id: string; storage_path: string; file_name: string; mime_type: string; size_bytes: number; created_at: string }; Insert: { booking_id: string; customer_id: string; storage_path: string; file_name: string; mime_type: string; size_bytes: number }; Update: never };
      reviews: { Row: { id: string; booking_id: string; customer_id: string; rating: number; comment: string | null; is_verified: boolean; created_at: string; updated_at: string }; Insert: { booking_id: string; customer_id: string; rating: number; comment?: string | null }; Update: { rating?: number; comment?: string | null } };
      payments: { Row: { id: string; booking_id: string; customer_id: string; provider: string; provider_order_id: string; provider_payment_id: string | null; provider_signature: string | null; amount_paise: number; currency: string; status: Database["public"]["Enums"]["payment_status"]; payment_method: string | null; failure_code: string | null; failure_description: string | null; idempotency_key: string; created_at: string; updated_at: string; paid_at: string | null }; Insert: { booking_id: string; customer_id: string; provider?: string; provider_order_id: string; amount_paise: number; currency?: string; status?: Database["public"]["Enums"]["payment_status"]; idempotency_key: string }; Update: Partial<Database["public"]["Tables"]["payments"]["Insert"]> };
      webhook_events: { Row: { id: string; provider: string; event_id: string; event_type: string; payload: Json; processed_at: string | null; created_at: string }; Insert: { provider: string; event_id: string; event_type: string; payload: Json; processed_at?: string | null }; Update: { processed_at?: string | null } };
      refunds: { Row: { id: string; payment_id: string; booking_id: string; provider_refund_id: string | null; amount_paise: number; reason: string | null; status: string; created_at: string; updated_at: string }; Insert: { payment_id: string; booking_id: string; amount_paise: number; reason?: string | null; status?: string }; Update: never };
      invoices: { Row: { id: string; booking_id: string; invoice_number: string; customer_id: string; subtotal_paise: number; discount_paise: number; tax_paise: number; total_paise: number; issued_at: string; created_at: string }; Insert: never; Update: never };
      notifications: { Row: { id: string; user_id: string; booking_id: string | null; type: string; title: string; message: string; channel: string; status: string; metadata: Json; read_at: string | null; created_at: string; sent_at: string | null }; Insert: { user_id: string; booking_id?: string | null; type: string; title: string; message: string; channel?: string; status?: string; metadata?: Json }; Update: { read_at?: string | null } };
      technicians: { Row: { id: string; user_id: string | null; full_name: string; phone: string; email: string | null; avatar_url: string | null; rating: number; completed_jobs: number; status: string; is_verified: boolean; city_id: string | null; created_at: string; updated_at: string }; Insert: { user_id?: string | null; full_name: string; phone: string; email?: string | null; status?: string; is_verified?: boolean; city_id?: string | null }; Update: Partial<Database["public"]["Tables"]["technicians"]["Insert"]> };
      booking_assignments: { Row: { id: string; booking_id: string; technician_id: string; assigned_at: string; accepted_at: string | null; rejected_at: string | null; completed_at: string | null; status: string; created_at: string }; Insert: never; Update: never };
      audit_logs: { Row: { id: string; actor_user_id: string | null; actor_role: string | null; action: string; entity_type: string; entity_id: string | null; metadata: Json; created_at: string }; Insert: { actor_user_id?: string | null; actor_role?: string | null; action: string; entity_type: string; entity_id?: string | null; metadata?: Json }; Update: never };
      support_tickets: { Row: { id: string; customer_id: string; booking_id: string | null; category: string; subject: string; status: string; priority: string; created_at: string; updated_at: string; closed_at: string | null }; Insert: { customer_id: string; booking_id?: string | null; category: string; subject: string; priority?: string }; Update: { status?: string; priority?: string; closed_at?: string | null } };
      support_messages: { Row: { id: string; ticket_id: string; sender_id: string | null; sender_role: string; message: string; created_at: string }; Insert: { ticket_id: string; sender_id?: string | null; sender_role: string; message: string }; Update: never };
      notification_deliveries: { Row: { id: string; notification_id: string; channel: string; provider: string; status: string; attempt_count: number; last_error: string | null; sent_at: string | null; created_at: string; updated_at: string }; Insert: { notification_id: string; channel: string; provider: string; status?: string; attempt_count?: number; last_error?: string | null; sent_at?: string | null }; Update: { status?: string; attempt_count?: number; last_error?: string | null; sent_at?: string | null } };
    };
    Views: Record<string, never>;
    Functions: {
      create_booking_transaction: {
        Args: { p_address_id: string; p_service_area_id: string; p_slot_id: string; p_items: Json; p_issue_types?: string[]; p_customer_notes?: string | null; p_coupon_code?: string | null; p_payment_method?: string };
        Returns: Database["public"]["Tables"]["bookings"]["Row"];
      };
      cancel_booking: { Args: { p_booking_id: string; p_reason: string }; Returns: Database["public"]["Tables"]["bookings"]["Row"] };
      reschedule_booking: { Args: { p_booking_id: string; p_slot_id: string }; Returns: Database["public"]["Tables"]["bookings"]["Row"] };
      record_payment_captured: { Args: { p_provider_order_id: string; p_provider_payment_id: string; p_provider_signature: string; p_method?: string | null }; Returns: Database["public"]["Tables"]["payments"]["Row"] };
      assign_technician: { Args: { p_booking_id: string; p_technician_id: string }; Returns: Database["public"]["Tables"]["booking_assignments"]["Row"] };
      transition_technician_job: { Args: { p_booking_id: string; p_next_status: Database["public"]["Enums"]["booking_status"] }; Returns: Database["public"]["Tables"]["bookings"]["Row"] };
      request_refund: { Args: { p_payment_id: string; p_amount_paise: number; p_reason: string }; Returns: Database["public"]["Tables"]["refunds"]["Row"] };
      create_support_ticket: { Args: { p_booking_id: string | null; p_category: string; p_subject: string; p_message: string }; Returns: Database["public"]["Tables"]["support_tickets"]["Row"] };
    };
    Enums: {
      booking_status: "confirmed" | "technician_assigned" | "technician_on_the_way" | "arrived" | "service_started" | "service_completed" | "cancelled";
      payment_status: "created" | "pending" | "processing" | "paid" | "failed" | "cancelled" | "refunded" | "partially_refunded" | "mock_paid";
      discount_type: "flat" | "percent";
    };
  };
};
