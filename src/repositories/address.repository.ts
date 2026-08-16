import type { SupabaseClient } from "@supabase/supabase-js";
import type { Address } from "@/types";
import type { Database } from "@/lib/supabase/database.types";

export class AddressRepository {
  constructor(private supabase: SupabaseClient) {}

  async list() {
    return this.supabase.from("addresses").select("*, cities(name, slug)").order("is_default", { ascending: false });
  }

  async create(userId: string, address: Address) {
    return this.supabase.from("addresses").insert(mapAddressToInsert(userId, address)).select("*").single();
  }

  async update(address: Address) {
    return this.supabase.from("addresses").update(mapAddressToUpdate(address)).eq("id", address.id).select("*").single();
  }

  async remove(id: string) {
    return this.supabase.from("addresses").delete().eq("id", id);
  }

  async setDefault(userId: string, id: string) {
    await this.supabase.from("addresses").update({ is_default: false }).eq("user_id", userId);
    return this.supabase.from("addresses").update({ is_default: true }).eq("id", id).eq("user_id", userId).select("*").single();
  }
}

function mapAddressToInsert(userId: string, address: Address): Database["public"]["Tables"]["addresses"]["Insert"] {
  return {
    user_id: userId,
    label: address.type,
    contact_name: address.contactName,
    phone: address.mobile,
    address_line_1: address.house,
    address_line_2: address.street,
    landmark: address.landmark,
    state: address.state,
    pincode: address.pincode,
    is_default: address.isDefault,
  };
}

function mapAddressToUpdate(address: Address): Database["public"]["Tables"]["addresses"]["Update"] {
  return {
    label: address.type,
    contact_name: address.contactName,
    phone: address.mobile,
    address_line_1: address.house,
    address_line_2: address.street,
    landmark: address.landmark,
    state: address.state,
    pincode: address.pincode,
    is_default: address.isDefault,
  };
}
