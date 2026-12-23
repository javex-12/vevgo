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
    detail: "AC car · Exact fare shown before you book",
    minutes: 18,
    unit: "mins away",
    tone: "bg-sun",
  },
  {
    id: "chop",
    label: "Food",
    route: "Smoky Jollof · Yaba",
    detail: "Still steaming · Rider on the way",
    minutes: 24,
    unit: "mins to your gate",
    tone: "bg-peach",
  },
  {
    id: "shop",
    label: "Groceries",
    route: "Market basket · Ikeja",
    detail: "Tomatoes, rice, eggs, plantain & drinks",
    minutes: 32,
    unit: "mins to your door",
    tone: "bg-mint",
  },
  {
    id: "send",
    label: "Parcel",
    route: "Express drop · Surulere to Lekki",
    detail: "Live map · Photo proof on arrival",
    minutes: 41,
    unit: "mins delivery",
    tone: "bg-sky",
  },
  {
    id: "pay",
    label: "Bills",
    route: "Airtime & Ikeja Electric",
    detail: "Sorted in seconds from your balance",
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
    title: "Know the fare before you lock the door.",
    body: "See your driver, car, and exact price upfront. No surprise surge halfway through Third Mainland traffic.",
    accent: "Upfront fare",
    surface: "bg-sun",
    span: "sm:col-span-2 lg:col-span-4 lg:row-span-2",
    art: "ride" as const,
    image: "/illustrations/ride.jpg",
  },
  {
    id: "food",
    slot: "service-food",
    kicker: "Food Delivery",
    title: "Your lunch, still steaming.",
    body: "Party jollof, amala, shawarma, or that quiet bukka on your street, brought hot straight to your gate.",
    accent: "Hot to gate",
    surface: "bg-peach",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    art: "food" as const,
    image: "/illustrations/food.jpg",
  },
  {
    id: "grocery",
    slot: "service-grocery",
    kicker: "Groceries",
    title: "Skip the Saturday market stress.",
    body: "Fresh tomatoes, ripe plantain, eggs, rice, and cold drinks picked carefully and dropped the same day.",
    accent: "Same-day picks",
    surface: "bg-mint",
    span: "sm:col-span-1 lg:col-span-2",
    art: "grocery" as const,
    image: "/illustrations/grocery.jpg",
  },
  {
    id: "parcel",
    slot: "service-parcel",
    kicker: "Parcel & Courier",
    title: "If it fits on a bike, it moves.",
    body: "Keys, outfits, birthday cakes, or office files. Follow the rider live and get a photo when it lands.",
    accent: "Photo proof",
    surface: "bg-sky",
    span: "sm:col-span-1 lg:col-span-2",
    art: "parcel" as const,
    image: "/illustrations/parcel.jpg",
  },
  {
    id: "bills",
    slot: "service-bills",
    kicker: "Bill Payments",
    title: "Lights out? Sorted in ten seconds.",
    body: "Buy prepaid units, recharge any line, or renew cable TV before kickoff.",
    accent: "Ten-second pay",
    surface: "bg-white",
    span: "sm:col-span-2 lg:col-span-2",
    art: "bills" as const,
    image: "/illustrations/bills.jpg",
  },
  {
    id: "wallet",
    slot: "service-wallet",
    kicker: "Wallet & Transfers",
    title: "Fund once. Move everywhere.",
    body: "One naira balance covers your morning ride, afternoon amala, and midnight data bundle.",
    accent: "One balance",
    surface: "bg-sun",
    span: "sm:col-span-1 lg:col-span-3",
    art: "wallet" as const,
    image: "/illustrations/wallet.jpg",
  },
  {
    id: "home",
    slot: "service-home",
    kicker: "Home Services",
    title: "Good help that actually shows up.",
    body: "Book vetted cleaners, laundry pick-ups, plumbers, and AC techs who arrive on schedule.",
    accent: "Vetted pros",
    surface: "bg-peach",
    span: "sm:col-span-1 lg:col-span-3",
    art: "home" as const,
    image: "/illustrations/home.jpg",
  },
  {
    id: "rewards",
    slot: "service-rewards",
    kicker: "Rewards & Referrals",
    title: "Cashback you can actually spend.",
    body: "Every trip and meal drops Vevgo Coins into your balance. Spend them on airtime, bills, or dinner.",
    accent: "Real coins",
    surface: "bg-mint",
    span: "sm:col-span-2 lg:col-span-6",
    art: "rewards" as const,
    image: "/illustrations/rewards.jpg",
  },
];

export const loopSteps = [
  {
    id: "fund",
    title: "Fund your wallet once",
    body: "Move naira in via transfer or card. One balance covers all eight daily runs.",
  },
  {
    id: "book",
    title: "Book a ride, meal, or errand",
    body: "Check your exact total upfront and watch your rider move live on the map.",
  },
  {
    id: "earn",
    title: "Coins drop on arrival",
    body: "The second your trip or order completes, Vevgo Coins land right in your wallet.",
  },
  {
    id: "spend",
    title: "Spend them like cash",
    body: "Put your coins toward airtime, data, power units, or your next meal.",
  },
];

export const badges = [
  "Upfront naira pricing",
  "Lagos-born support, 24/7",
  "One balance for eight runs",
  "Photo proof on every parcel",
  "Zero hidden checkout fees",
  "Coins that spend like cash",
];

export const cities = [
  {
    id: "lekki",
    name: "Lekki",
    area: "Phase 1 · Admiralty Way",
    eta: "11–14 mins",
    perk: "First neighbourhood live. Founding members start with launch credit waiting in their wallet.",
    x: 78,
    y: 62,
  },
  {
    id: "vi",
    name: "Victoria Island",
    area: "Adeola Odeku · Ozumba Mbadiwe",
    eta: "13–16 mins",
    perk: "Beat the lunch rush and keep clean ride and meal receipts in one place.",
    x: 62,
    y: 48,
  },
  {
    id: "ikeja",
    name: "Ikeja",
    area: "GRA · Allen Avenue · City Mall",
    eta: "14–18 mins",
    perk: "Groceries, rides, and express parcel pickups switch on together across mainland Ikeja.",
    x: 34,
    y: 28,
  },
  {
    id: "yaba",
    name: "Yaba",
    area: "Sabo · Tejuosho · Herbert Macaulay",
    eta: "10–13 mins",
    perk: "Late-night shawarma spots and campus-friendly errands open right from day one.",
    x: 48,
    y: 40,
  },
  {
    id: "surulere",
    name: "Surulere",
    area: "Bode Thomas · Adeniran Ogunsanya",
    eta: "15–19 mins",
    perk: "Straight-shot island to mainland deliveries without playing phone tag with riders.",
    x: 40,
    y: 58,
  },
  {
    id: "abuja",
    name: "Abuja",
    area: "Wuse 2 · Garki · Maitama",
    eta: "16–20 mins",
    perk: "Wuse 2 and Garki waitlist members go first the second our capital riders roll out.",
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
    headline: "Five apps on your phone is four too many.",
    lede: "Order dinner, grab a ride, pay power bills, and restock the kitchen from one calm wallet.",
    points: [
      { stat: "One balance", label: "Pays for rides, food, bills & errands" },
      { stat: "Clear fares", label: "No surprises after you tap confirm" },
      { stat: "Real coins", label: "Cashback you actually spend" },
    ],
    cta: "Save my spot",
    surface: "bg-sun",
    slot: "partner-user",
  },
  {
    id: "driver",
    label: "Riders & Drivers",
    headline: "Keep more of what you hustle for.",
    lede: "See pickup, drop-off, and exact payout before you tap accept. Earnings land cleanly in your wallet.",
    points: [
      { stat: "Full trip info", label: "Know your route and pay upfront" },
      { stat: "Quick payouts", label: "Money settles straight into your wallet" },
      { stat: "Human help", label: "Real Lagos support when you need it" },
    ],
    cta: "Ride with Vevgo",
    surface: "bg-mint",
    slot: "partner-driver",
  },
  {
    id: "vendor",
    label: "Food & Stores",
    headline: "More orders. Way less back-and-forth.",
    lede: "Put your kitchen or supermarket in front of hungry neighbourhoods nearby and manage menus in seconds.",
    points: [
      { stat: "Your prices", label: "Update menus and hours whenever" },
      { stat: "Steady payouts", label: "Clean settlement on every order" },
      { stat: "Safe handoffs", label: "Verified pickup codes at your counter" },
    ],
    cta: "List your store",
    surface: "bg-peach",
    slot: "partner-vendor",
  },
];

export const perks = [
  {
    title: "Founding Member Badge",
    body: "Claim a permanent early badge among the first 5,000 Nigerians on Vevgo.",
  },
  {
    title: "Day-One Wallet Credit",
    body: "Start with free launch credit dropped into your account when your street goes live.",
  },
  {
    title: "First Through the Door",
    body: "Get your invite link before public launch and skip the queue.",
  },
];

export const ROLE_EVENT = "vevgo:role";

export function naira(value: number) {
  return `₦${Math.round(value).toLocaleString("en-NG")}`;
}
