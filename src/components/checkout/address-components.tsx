"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Plus } from "lucide-react";
import { addressSchema } from "@/schemas/customer.schema";
import { addressService } from "@/services/address.service";
import { availabilityService } from "@/services/availability.service";
import { useAddressStore } from "@/stores/address.store";
import { useCheckoutStore } from "@/stores/checkout.store";
import { Button } from "@/components/ui/button";
import type { Address } from "@/types";
import type { z } from "zod";
import { useState } from "react";

type AddressFormValues = z.infer<typeof addressSchema>;

export function AddressCard({ address, selected, onSelect, actions = false }: { address: Address; selected?: boolean; onSelect?: () => void; actions?: boolean }) {
  const deleteAddress = useAddressStore((state) => state.deleteAddress);
  const setDefault = useAddressStore((state) => state.setDefault);
  return (
    <article className={`rounded-lg border p-4 ${selected ? "border-violet-700 bg-violet-50" : "border-neutral-200 bg-white"}`}>
      <button type="button" onClick={onSelect} className="block w-full text-left">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-neutral-950">{address.type}{address.isDefault ? " • Default" : ""}</h3>
          {selected ? <span className="text-sm font-semibold text-violet-700">Selected</span> : null}
        </div>
        <p className="mt-2 text-sm leading-6 text-neutral-600">{address.contactName}<br />{address.house}, {address.street}<br />{address.city}, {address.state} {address.pincode}</p>
      </button>
      {actions ? <div className="mt-4 flex gap-3 text-sm"><button onClick={() => setDefault(address.id)} className="font-semibold text-violet-700">Set default</button><button onClick={() => window.confirm("Delete this address?") && deleteAddress(address.id)} className="font-semibold text-red-600">Delete</button></div> : null}
    </article>
  );
}

export function AddressForm({ onSaved }: { onSaved?: (address: Address) => void }) {
  const addAddress = useAddressStore((state) => state.addAddress);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: { type: "Home", city: "Tirupattur", state: "Tamil Nadu" },
  });
  function save(values: AddressFormValues) {
    const address = addAddress(values);
    onSaved?.(address);
    reset();
  }
  return (
    <form onSubmit={handleSubmit(save)} className="grid gap-4 enterprise-card p-5 md:grid-cols-2">
      {(["house", "street", "landmark", "city", "state", "pincode", "contactName", "mobile"] as const).map((field) => (
        <label key={field} className="block text-sm font-semibold text-neutral-800">
          {fieldLabels[field]}
          <input {...register(field)} className="enterprise-input mt-2 font-normal" />
          {errors[field] ? <span className="mt-1 block text-xs font-normal text-red-600">{errors[field]?.message}</span> : null}
        </label>
      ))}
      <label className="block text-sm font-semibold text-neutral-800">
        Address type
        <select {...register("type")} className="enterprise-input mt-2 font-normal">
          <option>Home</option><option>Office</option><option>Other</option>
        </select>
      </label>
      <div className="md:col-span-2"><Button type="submit"><Plus className="h-4 w-4" /> Add New Address</Button></div>
    </form>
  );
}

const fieldLabels: Record<string, string> = {
  house: "House / Flat / Building",
  street: "Street / Area",
  landmark: "Landmark",
  city: "City",
  state: "State",
  pincode: "Pincode",
  contactName: "Contact Name",
  mobile: "Mobile Number",
};

export function AddressSelector() {
  const addresses = useAddressStore((state) => state.addresses);
  const addAddress = useAddressStore((state) => state.addAddress);
  const selectedAddress = useCheckoutStore((state) => state.selectedAddress);
  const setAddress = useCheckoutStore((state) => state.setAddress);
  const [availability, setAvailability] = useState<string>();

  async function select(address: Address) {
    setAddress(address);
    const ok = await availabilityService.checkPincode(address.pincode);
    setAvailability(ok ? "Great! Purple Squad serves this area." : "We're not available in this location yet.");
  }

  async function useCurrent() {
    const detected = await addressService.detectCurrentLocation();
    const address = addAddress(detected);
    select(address);
  }

  return (
    <div className="space-y-5">
      <button type="button" onClick={useCurrent} className="flex w-full items-center gap-3 rounded-lg border border-violet-100 bg-violet-50 p-4 text-left font-semibold text-violet-800"><MapPin className="h-5 w-5" /> Use Current Location</button>
      <div className="grid gap-4 md:grid-cols-2">{addresses.map((address) => <AddressCard key={address.id} address={address} selected={selectedAddress?.id === address.id} onSelect={() => select(address)} />)}</div>
      {availability ? <p className={`rounded-lg p-3 text-sm font-semibold ${availability.startsWith("Great") ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>{availability} {!availability.startsWith("Great") ? <button className="ml-2 underline">Notify me when available</button> : null}</p> : null}
      <AddressForm onSaved={select} />
    </div>
  );
}
