export type Role = "user" | "driver" | "vendor";

export type LoopMode = "ride" | "chop" | "shop" | "send" | "pay";

export const greetings = [
  { text: "How far?", note: "Pidgin" },
  { text: "Ẹ káàbọ̀", note: "Yoruba" },
  { text: "Nnọọ", note: "Igbo" },
  { text: "Sannu", note: "Hausa" },
  { text: "Welcome", note: "English" },
];

export const loopModes: {
  id: LoopMode;
  label: string;
  route: string;
  detail: string;
  minutes: number;
  unit: string;
  tone: string;
}[] = [
  {
    id: "ride",
    label: "Ride",
    route: "Lekki Phase 1 → Victoria Island",
    detail: "AC car · See your price before you book",
    minutes: 18,
    unit: "mins away",
    tone: "bg-sun",
  },
  {
    id: "chop",
    label: "Food",
    route: "Smoky Jollof · Yaba",
    detail: "Fresh & hot · Rider on the way",
    minutes: 24,
    unit: "mins to your gate",
    tone: "bg-peach",
  },
  {
    id: "shop",
    label: "Groceries",
    route: "Weekly basket · Ikeja",
    detail: "Rice, tomatoes, eggs, drinks & snacks",
    minutes: 32,
    unit: "mins to your door",
    tone: "bg-mint",
  },
  {
    id: "send",
    label: "Parcel",
    route: "Delivery · Surulere to Lekki",
    detail: "Tracked live · Photo proof on drop-off",
    minutes: 41,
    unit: "mins delivery",
    tone: "bg-sky",
  },
  {
    id: "pay",
    label: "Bills",
    route: "Airtime & Ikeja Electric",
    detail: "Pay in seconds from your Vevgo wallet",
    minutes: 1,
    unit: "min instant",
    tone: "bg-white",
  },
];

export const services = [
  {
    id: "ride",
    slot: "service-ride",
    kicker: "Ride-Hailing",
    title: "Fast, safe rides across town",
    body: "Know the exact fare, the car, and your driver before you step outside. No story, no surprise charges.",
    accent: "Fixed fare",
    surface: "bg-sun",
    span: "sm:col-span-2 lg:col-span-4 lg:row-span-2",
    art: "ride" as const,
    image: "/illustrations/ride.jpg",
  },
  {
    id: "food",
    slot: "service-food",
    kicker: "Food Delivery",
    title: "Hot meals delivered fast",
    body: "Party jollof, swallow, shawarma, and your favorite local spots delivered straight to your doorstep.",
    accent: "Always hot",
    surface: "bg-peach",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    art: "food" as const,
    image: "/illustrations/food.jpg",
  },
  {
    id: "grocery",
    slot: "service-grocery",
    kicker: "Groceries",
    title: "Shop the market from home",
    body: "Fresh fruit, rice, veggies, gas refills, and weekend drinks without fighting Lagos traffic.",
    accent: "Fresh picks",
    surface: "bg-mint",
    span: "sm:col-span-1 lg:col-span-2",
    art: "grocery" as const,
    image: "/illustrations/grocery.jpg",
  },
  {
    id: "parcel",
    slot: "service-parcel",
    kicker: "Parcel & Courier",
    title: "Send packages anywhere",
    body: "Documents, clothes, food packs, or gifts. Track every turn and get photo proof when it arrives.",
    accent: "Live tracking",
    surface: "bg-sky",
    span: "sm:col-span-1 lg:col-span-2",
    art: "parcel" as const,
    image: "/illustrations/parcel.jpg",
  },
  {
    id: "bills",
    slot: "service-bills",
    kicker: "Bill Payments",
    title: "Power, airtime & data in seconds",
    body: "Buy electricity units, recharge any network, or pay cable TV from the same app.",
    accent: "Instant",
    surface: "bg-white",
    span: "sm:col-span-2 lg:col-span-2",
    art: "bills" as const,
    image: "/illustrations/bills.jpg",
  },
  {
    id: "wallet",
    slot: "service-wallet",
    kicker: "Wallet & Transfers",
    title: "One wallet for everything",
    body: "Add money once and pay for rides, food, groceries, bills, and transfers with zero hassle.",
    accent: "Fast transfers",
    surface: "bg-sun",
    span: "sm:col-span-1 lg:col-span-3",
    art: "wallet" as const,
    image: "/illustrations/wallet.jpg",
  },
  {
    id: "home",
    slot: "service-home",
    kicker: "Home Services",
    title: "Trusted pros at your door",
    body: "Book home cleaning, laundry, plumbing, or repairs with vetted professionals who show up on time.",
    accent: "Verified pros",
    surface: "bg-peach",
    span: "sm:col-span-1 lg:col-span-3",
    art: "home" as const,
    image: "/illustrations/home.jpg",
  },
  {
    id: "rewards",
    slot: "service-rewards",
    kicker: "Rewards & Referrals",
    title: "Earn real cashback every time",
    body: "Every ride, meal, and parcel earns you Vevgo Coins you can spend on airtime, data, or your next order.",
    accent: "Real value",
    surface: "bg-mint",
    span: "sm:col-span-2 lg:col-span-6",
    art: "rewards" as const,
    image: "/illustrations/rewards.jpg",
  },
];

export const loopSteps = [
  {
    id: "fund",
    title: "Top up your wallet",
    body: "Add naira once via bank transfer or card. Use the same balance for all 8 services.",
  },
  {
    id: "book",
    title: "Order food, rides, or errands",
    body: "See your total clearly before you tap confirm. Track every rider live on the map.",
  },
  {
    id: "earn",
    title: "Get instant cashback coins",
    body: "The moment your trip or order completes, Vevgo Coins drop right into your wallet.",
  },
  {
    id: "spend",
    title: "Use coins like real cash",
    body: "Turn your coins into airtime, data, electricity bills, or discounts on your next meal.",
  },
];

export const badges = [
  "Fast delivery across Lagos ⚡",
  "Clear pricing, zero hidden fees",
  "24/7 friendly Nigerian support",
  "Safe, bank-grade payments",
  "One app for 8 daily needs",
  "Real cashback on every order",
];

export const cities = [
  {
    id: "lekki",
    name: "Lekki",
    area: "Phase 1 · Admiralty Way",
    eta: "11–14 mins",
    perk: "First launch zone. Early members get a welcome bonus credited on day one.",
    x: 78,
    y: 62,
  },
  {
    id: "vi",
    name: "Victoria Island",
    area: "Adeola Odeku · Ozumba Mbadiwe",
    eta: "13–16 mins",
    perk: "Quick work commutes, lunch deliveries, and simple receipts in one place.",
    x: 62,
    y: 48,
  },
  {
    id: "ikeja",
    name: "Ikeja",
    area: "GRA · Allen Avenue · City Mall",
    eta: "14–18 mins",
    perk: "Groceries, rides, and parcel pickups open together across mainland Ikeja.",
    x: 34,
    y: 28,
  },
  {
    id: "yaba",
    name: "Yaba",
    area: "Sabo · Tejuosho · Herbert Macaulay",
    eta: "10–13 mins",
    perk: "Late-night food spots and student-friendly deliveries launch first here.",
    x: 48,
    y: 40,
  },
  {
    id: "surulere",
    name: "Surulere",
    area: "Bode Thomas · Adeniran Ogunsanya",
    eta: "15–19 mins",
    perk: "Fast, fairly priced island-to-mainland parcel delivery from day one.",
    x: 40,
    y: 58,
  },
  {
    id: "abuja",
    name: "Abuja",
    area: "Wuse 2 · Garki · Maitama",
    eta: "16–20 mins",
    perk: "Capital city waitlist members get priority access the moment we go live.",
    x: 18,
    y: 78,
  },
];

export const partnerTabs: {
  id: Role;
  label: string;
  headline: string;
  lede: string;
  points: { stat: string; label: string }[];
  cta: string;
  surface: string;
  slot: string;
}[] = [
  {
    id: "user",
    label: "Customers",
    headline: "Everything you need in one app.",
    lede: "Stop switching between five apps every day. Order food, book rides, buy groceries, and pay bills from one wallet.",
    points: [
      { stat: "1 wallet", label: "Pay for rides, food, bills & more" },
      { stat: "Upfront price", label: "No surprises before you confirm" },
      { stat: "Cashback", label: "Earn coins you can actually spend" },
    ],
    cta: "Join the waitlist",
    surface: "bg-sun",
    slot: "partner-user",
  },
  {
    id: "driver",
    label: "Riders & Drivers",
    headline: "Earn more with clear trips.",
    lede: "See pickup, drop-off, and your exact payout before you accept any ride or delivery. Fast payouts straight to your wallet.",
    points: [
      { stat: "Clear trips", label: "Know your route & pay upfront" },
      { stat: "Fast payouts", label: "Get paid right into your wallet" },
      { stat: "Real support", label: "Friendly humans ready to help" },
    ],
    cta: "Sign up as a rider",
    surface: "bg-mint",
    slot: "partner-driver",
  },
  {
    id: "vendor",
    label: "Food & Stores",
    headline: "Reach more hungry customers.",
    lede: "List your restaurant or supermarket on Vevgo. Manage orders, menu items, and payouts effortlessly from one dashboard.",
    points: [
      { stat: "Full control", label: "Update prices & hours anytime" },
      { stat: "Quick payouts", label: "Money settles smoothly & reliably" },
      { stat: "Safe handoffs", label: "Verified pickups at your counter" },
    ],
    cta: "Partner your store",
    surface: "bg-peach",
    slot: "partner-vendor",
  },
];

export const perks = [
  {
    title: "Early Member Badge",
    body: "Join the first 5,000 Nigerians on Vevgo and stand out inside the app.",
  },
  {
    title: "Launch-Day Wallet Bonus",
    body: "Get free naira credit dropped into your wallet when your area goes live.",
  },
  {
    title: "First Access Before Everyone",
    body: "Be the first to download the app and skip the public queue.",
  },
];

export const ROLE_EVENT = "vevgo:role";

export function naira(value: number) {
  return `₦${Math.round(value).toLocaleString("en-NG")}`;
}
