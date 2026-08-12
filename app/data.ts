export type University = {
  id: string;
  name: string;
  city: string;
  region: string;
};

export type Vendor = {
  slug: string;
  name: string;
  university: string;
  city: string;
  region: string;
  status: "open" | "closed";
  category: string;
  tagline: string;
  products: Array<{ name: string; price: string; description: string; deal?: string }>;
};

export const universities: University[] = [
  { id: "ug", name: "University of Ghana", city: "Accra", region: "Greater Accra" },
  { id: "knust", name: "KNUST", city: "Kumasi", region: "Ashanti" },
  { id: "ucc", name: "University of Cape Coast", city: "Cape Coast", region: "Central" },
  { id: "udsg", name: "University for Development Studies", city: "Tamale", region: "Northern" },
];

export const vendors: Vendor[] = [
  {
    slug: "jollof-hut",
    name: "Jollof Hut",
    university: "University of Ghana",
    city: "Accra",
    region: "Greater Accra",
    status: "open",
    category: "Local Comfort",
    tagline: "Fast, fresh uni favorites",
    products: [
      { name: "Special Jollof", price: "GHS 30", description: "Spicy rice with chicken and salad." },
      { name: "Grilled Tilapia", price: "GHS 45", description: "Smoked tilapia with banku." },
      { name: "Plantain Chips", price: "GHS 10", description: "Crunchy plantain snacks." },
    ],
  },
  {
    slug: "kruwa-kitchen",
    name: "Kruwa Kitchen",
    university: "KNUST",
    city: "Kumasi",
    region: "Ashanti",
    status: "closed",
    category: "Street Flavors",
    tagline: "Kumasi classics and quick bites",
    products: [
      { name: "Waakye Combo", price: "GHS 28", description: "Rice, beans, boiled egg and salad." },
      { name: "Fried Yam", price: "GHS 12", description: "Crispy yam served with pepper." },
      { name: "Gari Foto", price: "GHS 18", description: "Savory cassava meal with fish." },
    ],
  },
  {
    slug: "coast-bites",
    name: "Coast Bites",
    university: "University of Cape Coast",
    city: "Cape Coast",
    region: "Central",
    status: "open",
    category: "Seafood & More",
    tagline: "Fresh catches for campus cravings",
    products: [
      { name: "Fish and Fried Rice", price: "GHS 35", description: "Grilled fish with coconut rice." },
      { name: "Boiled Yam", price: "GHS 15", description: "Yam with garden egg stew." },
      { name: "Kelewele", price: "GHS 9", description: "Spicy fried plantain." },
    ],
  },
  {
    slug: "northern-grill",
    name: "Northern Grill",
    university: "University for Development Studies",
    city: "Tamale",
    region: "Northern",
    status: "open",
    category: "Comfort Plates",
    tagline: "Hearty meals for students on the go",
    products: [
      { name: "Tuo Zaafi", price: "GHS 25", description: "Local staple with okra soup." },
      { name: "Rice and Stew", price: "GHS 22", description: "Rice served with beef stew." },
      { name: "Roasted Plantain", price: "GHS 12", description: "Smoky plantain with sauce." },
    ],
  },
];

export const featureItems = [
  {
    title: "University-first vendor matching",
    description: "Vendors are scoped by region, city and university — no generic radius matching.",
  },
  {
    title: "Fast customer onboarding",
    description: "Email OTP, location setup, and delivery address selection built for student life.",
  },
  {
    title: "Vendor dashboard & order lifecycle",
    description: "Vendors accept orders, manage prep status and toggle open/closed availability.",
  },
  {
    title: "Rider-ready delivery flow",
    description: "Orders are shared with riders in the same city or region, with confirmation-code handoff.",
  },
];
