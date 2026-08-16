export type CategoryStatus = "active" | "coming-soon";

export type City = {
  id: string;
  name: string;
  slug: string;
  popularAreas: string[];
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  status: CategoryStatus;
};

export type ServicePackage = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  price: number;
  discountedPrice?: number;
  rating: number;
  reviewCount: number;
  duration: string;
  thumbnail: string;
  images: string[];
  popular?: boolean;
  benefits: string[];
  included: string[];
  excluded: string[];
  process: string[];
  warranty: string;
  locations: string[];
  keywords: string[];
};

export type CartLine = {
  serviceId: string;
  serviceName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  thumbnail: string;
  duration?: string;
  warranty?: string;
};

export type Review = {
  id: string;
  customer: string;
  rating: number;
  service: string;
  review: string;
  date: string;
  verified: boolean;
};

export type User = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  createdAt: string;
};

export type AddressType = "Home" | "Office" | "Other";

export type Address = {
  id: string;
  type: AddressType;
  contactName: string;
  mobile: string;
  house: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
};

export type SlotStatus = "available" | "limited" | "unavailable";
export type SlotPeriod = "Morning" | "Afternoon" | "Evening";

export type TimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
  period: SlotPeriod;
  status: SlotStatus;
};

export type Coupon = {
  code: string;
  type: "flat" | "percent";
  value: number;
  minimumOrder: number;
  maximumDiscount?: number;
  expiry: string;
  eligibleServices?: string[];
};

export type PaymentMethod = "upi" | "card" | "netbanking" | "pay_after_service";
export type PaymentStatus = "pending" | "processing" | "success" | "failed";

export type BookingStatus =
  | "confirmed"
  | "technician_assigned"
  | "technician_on_the_way"
  | "arrived"
  | "service_started"
  | "service_completed"
  | "cancelled";

export type Technician = {
  id: string;
  name: string;
  rating: number;
  completedJobs: number;
  verified: boolean;
  phone: string;
};

export type BookingItem = {
  serviceId: string;
  serviceName: string;
  quantity: number;
  unitPrice: number;
  thumbnail: string;
  duration?: string;
  warranty?: string;
};

export type Booking = {
  id: string;
  bookingNumber: string;
  customerId: string;
  items: BookingItem[];
  address: Address;
  scheduledDate: string;
  scheduledSlot: TimeSlot;
  issueTypes: string[];
  customerNotes?: string;
  attachments: { name: string; type: string; size: number }[];
  subtotal: number;
  discount: number;
  visitFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  technician?: Technician;
  createdAt: string;
  updatedAt: string;
};

export type CheckoutState = {
  selectedAddress?: Address;
  selectedDate?: string;
  selectedSlot?: TimeSlot;
  issueTypes: string[];
  notes: string;
  attachmentsMetadata: { name: string; type: string; size: number }[];
  couponCode?: string;
  paymentMethod?: PaymentMethod;
};

export type Offer = {
  id: string;
  title: string;
  description: string;
  label: string;
  code: string;
};
