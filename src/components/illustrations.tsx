import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ArtProps = { className?: string };

const popSpring = { type: "spring" as const, stiffness: 360, damping: 20, mass: 0.7 };

function Frame({
  className,
  bg,
  children,
}: {
  className?: string;
  bg: string;
  children: ReactNode;
}) {
  return (
    <motion.svg
      viewBox="0 0 360 260"
      className={className}
      fill="none"
      aria-hidden="true"
      initial="rest"
      whileHover="hover"
    >
      <rect width="360" height="260" rx="24" fill={bg} />
      {children}
    </motion.svg>
  );
}

/** 2. Ride-Hailing: Sleek yellow Nigerian city taxi/ride car with floating location pin */
export function RideArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFF2C6">
      {/* Background geometric city skyline */}
      <g opacity="0.28">
        <rect x="28" y="108" width="44" height="92" rx="6" fill="#0C513F" />
        <rect x="82" y="76" width="52" height="124" rx="6" fill="#00A859" />
        <rect x="234" y="92" width="48" height="108" rx="6" fill="#00A859" />
        <rect x="292" y="122" width="42" height="78" rx="6" fill="#0C513F" />
      </g>

      {/* Road base */}
      <rect x="24" y="196" width="312" height="12" rx="6" fill="#141414" opacity="0.1" />
      <rect x="52" y="200" width="34" height="4" rx="2" fill="#FFF9EB" opacity="0.8" />
      <rect x="116" y="200" width="42" height="4" rx="2" fill="#FFF9EB" opacity="0.8" />
      <rect x="190" y="200" width="42" height="4" rx="2" fill="#FFF9EB" opacity="0.8" />
      <rect x="264" y="200" width="34" height="4" rx="2" fill="#FFF9EB" opacity="0.8" />

      {/* Ground shadow */}
      <ellipse cx="180" cy="196" rx="116" ry="12" fill="#141414" opacity="0.09" />

      {/* Main Subject: Sleek yellow Nigerian city taxi */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 160px" }}
      >
        {/* Taxi roof sign */}
        <rect x="150" y="102" width="56" height="18" rx="6" fill="#0C513F" />
        <text
          x="178"
          y="115"
          textAnchor="middle"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fill="#FFF2C6"
          letterSpacing="0.06em"
        >
          VEVGO
        </text>

        {/* Car upper cabin */}
        <path
          d="M104 148c10-22 24-32 48-32h56c26 0 42 10 56 32H104Z"
          fill="#F4B400"
        />
        {/* Windows */}
        <path d="M116 146c7-14 16-20 34-20h22v20h-56Z" fill="#DCF0FF" />
        <path d="M180 126h26c16 0 26 6 36 20h-62v-20Z" fill="#DCF0FF" />

        {/* Car body */}
        <path
          d="M66 174c0-14 8-24 22-26l20-4h144c22 0 42 10 46 28v10c0 6-4 10-10 10H76c-6 0-10-4-10-10v-8Z"
          fill="#FFD43B"
        />
        {/* Lower trim stripe */}
        <path d="M68 172h228v8c0 4-3 6-6 6H74c-3 0-6-2-6-6v-8Z" fill="#F29F05" />

        {/* Lagos checker strip */}
        <g fill="#141414" opacity="0.85">
          <rect x="132" y="156" width="10" height="8" rx="1.5" />
          <rect x="152" y="156" width="10" height="8" rx="1.5" />
          <rect x="172" y="156" width="10" height="8" rx="1.5" />
          <rect x="192" y="156" width="10" height="8" rx="1.5" />
          <rect x="142" y="164" width="10" height="8" rx="1.5" />
          <rect x="162" y="164" width="10" height="8" rx="1.5" />
          <rect x="182" y="164" width="10" height="8" rx="1.5" />
        </g>

        {/* Headlight & taillight */}
        <path d="M276 154h16c4 0 6 4 6 8v2h-16c-4 0-6-4-6-8v-2Z" fill="#FFF9EB" />
        <rect x="66" y="156" width="10" height="10" rx="3" fill="#E25B2D" />

        {/* Wheels */}
        <circle cx="114" cy="186" r="22" fill="#141414" />
        <circle cx="114" cy="186" r="10" fill="#FFF9EB" />
        <circle cx="114" cy="186" r="4" fill="#0C513F" />

        <circle cx="248" cy="186" r="22" fill="#141414" />
        <circle cx="248" cy="186" r="10" fill="#FFF9EB" />
        <circle cx="248" cy="186" r="4" fill="#0C513F" />
      </motion.g>

      {/* Floating Accent: Location pin */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "286px 76px" }}
      >
        <path
          d="M286 38c-16 0-28 12-28 28 0 20 28 46 28 46s28-26 28-46c0-16-12-28-28-28Z"
          fill="#E25B2D"
        />
        <circle cx="286" cy="66" r="11" fill="#FFF9EB" />
        <circle cx="286" cy="66" r="5" fill="#00A859" />
      </motion.g>

      {/* Floating speed dots */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { x: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="34" y="148" width="22" height="5" rx="2.5" fill="#00A859" />
        <rect x="44" y="160" width="14" height="5" rx="2.5" fill="#E25B2D" />
      </motion.g>
    </Frame>
  );
}

/** 3. Food Delivery: Steaming bowl of Nigerian Jollof rice with fried plantain, chicken, and floating spice leaves */
export function ChopArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFE2D1">
      {/* Subtle table mat */}
      <ellipse cx="180" cy="212" rx="112" ry="14" fill="#141414" opacity="0.09" />

      {/* Main Subject: Steaming bowl of Jollof rice */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 158px" }}
      >
        {/* Mound of smoky Nigerian Jollof */}
        <path
          d="M90 142c8-36 42-56 90-56s82 20 90 56H90Z"
          fill="#E25B2D"
        />
        <path
          d="M116 126c16-20 38-30 66-30 22 0 42 8 56 24-28 6-94 12-122 6Z"
          fill="#F26F3A"
        />

        {/* Jollof grain flecks */}
        <g fill="#FFD43B" opacity="0.85">
          <ellipse cx="144" cy="118" rx="6" ry="3" transform="rotate(-18 144 118)" />
          <ellipse cx="172" cy="108" rx="6" ry="3" transform="rotate(12 172 108)" />
          <ellipse cx="204" cy="116" rx="5.5" ry="2.8" transform="rotate(-8 204 116)" />
          <ellipse cx="160" cy="130" rx="6" ry="3" transform="rotate(24 160 130)" />
        </g>

        {/* Fried plantain (Dodo) slices */}
        <g>
          <ellipse cx="122" cy="126" rx="22" ry="11" fill="#F29F05" transform="rotate(-24 122 126)" />
          <ellipse cx="122" cy="124" rx="16" ry="7" fill="#FFD43B" transform="rotate(-24 122 124)" />
          <ellipse cx="148" cy="112" rx="20" ry="10" fill="#F29F05" transform="rotate(-12 148 112)" />
          <ellipse cx="148" cy="110" rx="14" ry="6" fill="#FFD43B" transform="rotate(-12 148 110)" />
        </g>

        {/* Glazed grilled chicken drumstick */}
        <g transform="translate(198, 92) rotate(16)">
          <rect x="34" y="18" width="28" height="10" rx="5" fill="#FFF9EB" />
          <circle cx="62" cy="18" r="7" fill="#FFF9EB" />
          <circle cx="62" cy="28" r="7" fill="#FFF9EB" />
          <ellipse cx="22" cy="23" rx="28" ry="18" fill="#8C3B1E" />
          <ellipse cx="18" cy="17" rx="16" ry="7" fill="#B6552A" opacity="0.7" />
        </g>

        {/* Ceramic bowl */}
        <path
          d="M78 140h204c-6 44-42 74-102 74s-96-30-102-74Z"
          fill="#0C513F"
        />
        <rect x="74" y="136" width="212" height="16" rx="8" fill="#00A859" />
        {/* Decorative geometric band */}
        <path
          d="M112 174c18 12 42 18 68 18s50-6 68-18"
          stroke="#FFF2C6"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.55"
        />
      </motion.g>

      {/* Floating Accent: Rising steam curls */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -10, 0], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M144 76c-8-10 8-18 0-30"
          stroke="#FFF9EB"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M180 68c-8-10 8-20 0-32"
          stroke="#FFF9EB"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M216 76c-8-10 8-18 0-28"
          stroke="#FFF9EB"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Floating spice leaves */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-4, 5, -4] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "82px 84px" }}
      >
        <path d="M64 96c8-20 26-24 38-18-6 18-22 24-38 18Z" fill="#00A859" />
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, 7, 0], rotate: [4, -4, 4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        style={{ transformOrigin: "288px 80px" }}
      >
        <path d="M270 86c6-18 24-22 36-14-6 16-22 22-36 14Z" fill="#0C513F" />
        <circle cx="298" cy="112" r="6" fill="#FFD43B" />
      </motion.g>
    </Frame>
  );
}

/** 4. Grocery Delivery: Bright yellow slotted basket overflowing with watermelon, bananas, and local snacks, held by a hand */
export function ShopArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#D9F7E6">
      <ellipse cx="176" cy="214" rx="108" ry="12" fill="#141414" opacity="0.08" />

      {/* Main Subject: Overflowing yellow shopping basket */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "174px 148px" }}
      >
        {/* Leafy greens */}
        <path d="M106 118c-8-26 10-48 34-42 6 18-4 38-34 42Z" fill="#00A859" />
        <path d="M132 114c-2-28 20-48 44-36 2 20-16 36-44 36Z" fill="#0C513F" />

        {/* Watermelon slice */}
        <g transform="translate(154, 60) rotate(-10)">
          <path d="M0 58c0-32 28-52 60-52s60 20 60 52H0Z" fill="#0C513F" />
          <path d="M8 54c0-26 23-42 52-42s52 16 52 42H8Z" fill="#E25B2D" />
          <circle cx="38" cy="36" r="3" fill="#141414" />
          <circle cx="60" cy="28" r="3" fill="#141414" />
          <circle cx="82" cy="38" r="3" fill="#141414" />
        </g>

        {/* Bananas */}
        <path
          d="M112 122c14-34 44-42 68-22-18-6-40 4-50 28l-18-6Z"
          fill="#FFD43B"
        />
        <path
          d="M96 122c12-30 40-36 62-18-16-4-36 6-46 24l-16-6Z"
          fill="#F2B705"
        />

        {/* Basket handle */}
        <path
          d="M124 124c4-46 98-46 102 0"
          stroke="#0C513F"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Bright yellow slotted shopping basket */}
        <path
          d="M84 122h182l-18 84c-2 8-8 12-16 12H118c-8 0-14-4-16-12l-18-84Z"
          fill="#FFD43B"
        />
        <rect x="76" y="114" width="198" height="18" rx="9" fill="#F29F05" />

        {/* Basket slots */}
        <g fill="#0C513F" opacity="0.22">
          <rect x="112" y="144" width="14" height="54" rx="7" />
          <rect x="142" y="144" width="14" height="54" rx="7" />
          <rect x="172" y="144" width="14" height="54" rx="7" />
          <rect x="202" y="144" width="14" height="54" rx="7" />
          <rect x="232" y="144" width="14" height="54" rx="7" />
        </g>
      </motion.g>

      {/* Hand Entry: Dark-skinned hand sliding in from the left edge */}
      <motion.g
        className="hand-entry"
        initial={reduce ? false : { x: -48, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <path d="M0 152h66c12 0 18 8 18 18s-6 18-18 18H0v-36Z" fill="#7D4427" />
        <rect x="52" y="144" width="38" height="14" rx="7" fill="#9A5936" />
        <rect x="56" y="160" width="36" height="13" rx="6.5" fill="#9A5936" />
        <rect x="50" y="175" width="32" height="12" rx="6" fill="#9A5936" />
        <rect x="0" y="148" width="22" height="44" rx="6" fill="#0C513F" />
      </motion.g>

      {/* Floating Accent: Tilted floating snack packet */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [10, 16, 10] }}
        transition={{ duration: 3.3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "294px 86px" }}
      >
        <rect x="266" y="52" width="56" height="70" rx="8" fill="#E25B2D" />
        <path d="M266 56l9-6 9 6 10-6 10 6 9-6 9 6v8h-56v-8Z" fill="#FFD43B" />
        <circle cx="294" cy="88" r="14" fill="#FFF9EB" />
        <circle cx="294" cy="88" r="7" fill="#00A859" />
      </motion.g>
    </Frame>
  );
}

/** 5. Parcel & Courier: Kraft delivery box with green tape and floating route arrow */
export function ParcelArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#DCF0FF">
      <ellipse cx="166" cy="212" rx="100" ry="12" fill="#141414" opacity="0.08" />

      {/* Main Subject: Kraft delivery box with green tape */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "162px 148px" }}
      >
        {/* Box body */}
        <rect x="86" y="96" width="148" height="106" rx="12" fill="#C9843A" />
        {/* Box side depth */}
        <path d="M204 96h18c6.6 0 12 5.4 12 12v82c0 6.6-5.4 12-12 12h-18V96Z" fill="#B16F2B" />
        {/* Top flap highlight */}
        <path d="M86 108c0-6.6 5.4-12 12-12h124c6.6 0 12 5.4 12 12v14H86v-14Z" fill="#DE9D54" />

        {/* Green Vevgo packing tape */}
        <rect x="144" y="96" width="32" height="106" fill="#00A859" />
        <rect x="86" y="138" width="148" height="18" fill="#0C513F" opacity="0.9" />

        {/* Crisp shipping label */}
        <rect x="102" y="164" width="44" height="24" rx="5" fill="#FFF9EB" />
        <rect x="108" y="170" width="22" height="4" rx="2" fill="#141414" opacity="0.7" />
        <rect x="108" y="178" width="32" height="4" rx="2" fill="#00A859" />
      </motion.g>

      {/* Floating Accent: Curved route arrow + pins */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-2, 3, -2] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "268px 82px" }}
      >
        <path
          d="M210 72c24-28 62-26 84 6"
          stroke="#0C513F"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="12 10"
        />
        <path
          d="M280 78l24 12-4-26-20 14Z"
          fill="#00A859"
        />
        <circle cx="204" cy="76" r="10" fill="#FFD43B" />
        <circle cx="300" cy="108" r="10" fill="#E25B2D" />
      </motion.g>
    </Frame>
  );
}

/** 6. Bill Payments: Smartphone displaying glowing lightning bolt (NEPA/power) and airtime receipt */
export function BillsArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#D9F7E6">
      <ellipse cx="166" cy="222" rx="84" ry="10" fill="#141414" opacity="0.08" />

      {/* Floating Accent: Airtime receipt card popping out from behind phone */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [8, 12, 8] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "256px 128px" }}
      >
        <rect x="206" y="70" width="96" height="118" rx="12" fill="#FFF9EB" />
        <rect x="220" y="88" width="44" height="10" rx="5" fill="#00A859" />
        <rect x="220" y="110" width="68" height="8" rx="4" fill="#141414" opacity="0.2" />
        <rect x="220" y="126" width="52" height="8" rx="4" fill="#141414" opacity="0.2" />
        <rect x="220" y="150" width="68" height="22" rx="8" fill="#FFF2C6" />
        <text
          x="254"
          y="165"
          textAnchor="middle"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fill="#0C513F"
        >
          PAID ₦
        </text>
      </motion.g>

      {/* Main Subject: Smartphone with glowing lightning bolt */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "152px 130px" }}
      >
        <rect x="92" y="34" width="120" height="192" rx="24" fill="#0C513F" />
        <rect x="102" y="48" width="100" height="160" rx="14" fill="#FFF9EB" />
        <rect x="134" y="40" width="36" height="5" rx="2.5" fill="#00A859" />

        {/* Glowing halo */}
        <circle cx="152" cy="116" r="38" fill="#FFF2C6" />
        <circle cx="152" cy="116" r="28" fill="#FFD43B" opacity="0.65" />
        {/* Lightning bolt (NEPA / Power) */}
        <path
          d="M158 84l-24 38h18l-6 28 28-40h-18l2-26Z"
          fill="#F29F05"
        />
        <path
          d="M156 88l-19 30h16l-5 24 22-32h-16l2-22Z"
          fill="#FFD43B"
        />

        {/* Bill action bars */}
        <rect x="118" y="166" width="68" height="12" rx="6" fill="#00A859" />
        <rect x="128" y="186" width="48" height="8" rx="4" fill="#141414" opacity="0.18" />
      </motion.g>
    </Frame>
  );
}

/** 7. Wallet & Transfers: Open leather wallet with crisp green Nigerian Naira notes and floating gold coins */
export function WalletArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFF2C6">
      <ellipse cx="180" cy="214" rx="112" ry="12" fill="#141414" opacity="0.08" />

      {/* Main Subject: Open brown leather wallet + green Naira notes */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "176px 146px" }}
      >
        {/* Back leather flap */}
        <rect x="78" y="88" width="196" height="114" rx="20" fill="#6F381E" />

        {/* Crisp green Nigerian Naira notes fanning out */}
        <g transform="rotate(-10 176 92)">
          <rect x="112" y="50" width="118" height="68" rx="10" fill="#00A859" />
          <circle cx="171" cy="84" r="18" fill="#D9F7E6" />
          <text
            x="171"
            y="91"
            textAnchor="middle"
            fontSize="20"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fill="#0C513F"
          >
            ₦
          </text>
        </g>

        <g transform="rotate(8 198 92)">
          <rect x="142" y="54" width="116" height="66" rx="10" fill="#0C513F" />
          <circle cx="200" cy="87" r="17" fill="#FFF2C6" />
          <text
            x="200"
            y="94"
            textAnchor="middle"
            fontSize="19"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fill="#0C513F"
          >
            ₦
          </text>
        </g>

        {/* Front leather pocket */}
        <rect x="74" y="108" width="204" height="98" rx="20" fill="#9A522C" />
        {/* Warm leather highlight band */}
        <path d="M74 128c0-11 9-20 20-20h164c11 0 20 9 20 20v6H74v-6Z" fill="#B56639" />

        {/* Wallet clasp */}
        <rect x="218" y="140" width="66" height="34" rx="12" fill="#6F381E" />
        <circle cx="238" cy="157" r="9" fill="#FFD43B" />
      </motion.g>

      {/* Floating Accent: Gold coins */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -9, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "82px 72px" }}
      >
        <circle cx="82" cy="72" r="22" fill="#F29F05" />
        <circle cx="82" cy="72" r="16" fill="#FFD43B" />
        <text
          x="82"
          y="78"
          textAnchor="middle"
          fontSize="16"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fill="#0C513F"
        >
          ₦
        </text>
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, 7, 0], rotate: [4, -4, 4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
        style={{ transformOrigin: "294px 66px" }}
      >
        <circle cx="294" cy="66" r="16" fill="#F29F05" />
        <circle cx="294" cy="66" r="11" fill="#FFD43B" />
      </motion.g>
    </Frame>
  );
}

/** 8. Home Services: Spray bottle, sparkling stars, and neatly folded laundry stack */
export function HomeArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFE2D1">
      <ellipse cx="180" cy="216" rx="118" ry="12" fill="#141414" opacity="0.08" />

      {/* Main Subject: Neatly folded laundry stack + spray bottle */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "184px 148px" }}
      >
        {/* Neatly folded laundry stack */}
        <g>
          <rect x="164" y="176" width="128" height="32" rx="14" fill="#0C513F" />
          <rect x="176" y="186" width="104" height="6" rx="3" fill="#00A859" opacity="0.6" />

          <rect x="170" y="144" width="116" height="32" rx="14" fill="#FFD43B" />
          <rect x="182" y="154" width="92" height="6" rx="3" fill="#FFF9EB" opacity="0.7" />

          <rect x="178" y="114" width="100" height="30" rx="13" fill="#DCF0FF" />
          <rect x="190" y="124" width="76" height="5" rx="2.5" fill="#FFF9EB" opacity="0.9" />
        </g>

        {/* Spray bottle */}
        <g>
          <rect x="86" y="120" width="60" height="88" rx="18" fill="#00A859" />
          <rect x="96" y="138" width="40" height="44" rx="10" fill="#FFF9EB" opacity="0.92" />
          <circle cx="116" cy="160" r="10" fill="#0C513F" />
          {/* Neck & nozzle */}
          <rect x="104" y="96" width="24" height="28" rx="6" fill="#0C513F" />
          <path d="M98 84c0-10 8-16 18-16h34l10 14h-42l-6 18h-14V84Z" fill="#0C513F" />
          <path d="M136 86l14 14-8 6-14-14 8-6Z" fill="#FFD43B" />
        </g>
      </motion.g>

      {/* Floating Accent: Sparkling stars & mist puffs */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "238px 74px" }}
      >
        <path d="M238 48l6 18 18 6-18 6-6 18-6-18-18-6 18-6 6-18Z" fill="#FFD43B" />
        <path d="M286 78l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#FFF9EB" />
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { x: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="174" cy="70" r="4.5" fill="#DCF0FF" />
        <circle cx="188" cy="60" r="6" fill="#FFF9EB" />
        <circle cx="192" cy="80" r="4" fill="#DCF0FF" />
      </motion.g>
    </Frame>
  );
}

/** 9. Rewards & Referrals: Golden gift box popping open with confetti and Vevgo reward coins */
export function RewardsArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#D9F7E6">
      <ellipse cx="180" cy="218" rx="108" ry="12" fill="#141414" opacity="0.08" />

      {/* Main Subject: Golden gift box popping open */}
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -2 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 168px" }}
      >
        {/* Gift box base */}
        <rect x="116" y="128" width="128" height="84" rx="14" fill="#FFD43B" />
        <rect x="168" y="128" width="24" height="84" fill="#0C513F" />
        <rect x="116" y="160" width="128" height="18" fill="#00A859" opacity="0.88" />

        {/* Popping lid */}
        <motion.g
          animate={reduce ? undefined : { y: [0, -10, 0], rotate: [-8, -14, -8] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "148px 118px" }}
        >
          <rect x="108" y="96" width="144" height="28" rx="10" fill="#F29F05" />
          <rect x="168" y="96" width="24" height="28" fill="#0C513F" />
          {/* Bow */}
          <path d="M180 96c-20-26-44-10-32 4h32v-4Z" fill="#E25B2D" />
          <path d="M180 96c20-26 44-10 32 4h-32v-4Z" fill="#E25B2D" />
        </motion.g>
      </motion.g>

      {/* Floating Accent: Vevgo reward coins & confetti */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 64px" }}
      >
        <circle cx="110" cy="64" r="20" fill="#F29F05" />
        <circle cx="110" cy="64" r="14" fill="#FFD43B" />
        <text
          x="110"
          y="70"
          textAnchor="middle"
          fontSize="14"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fill="#0C513F"
        >
          V
        </text>
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -9, 0], rotate: [5, -6, 5] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        style={{ transformOrigin: "260px 62px" }}
      >
        <circle cx="260" cy="62" r="22" fill="#0C513F" />
        <circle cx="260" cy="62" r="15" fill="#00A859" />
        <text
          x="260"
          y="68"
          textAnchor="middle"
          fontSize="16"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fill="#FFF2C6"
        >
          ₦
        </text>
      </motion.g>

      {/* Confetti shapes */}
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
      >
        <rect x="74" y="106" width="12" height="6" rx="3" fill="#E25B2D" transform="rotate(28 74 106)" />
        <rect x="278" y="114" width="14" height="6" rx="3" fill="#FFD43B" transform="rotate(-24 278 114)" />
        <circle cx="192" cy="48" r="6" fill="#E25B2D" />
        <circle cx="226" cy="42" r="5" fill="#00A859" />
        <rect x="148" y="42" width="10" height="10" rx="2" fill="#0C513F" transform="rotate(18 148 42)" />
      </motion.g>
    </Frame>
  );
}

/** Partner Showcase Illustrations */
export function UserArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFF2C6">
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1 }, hover: { scale: 1.05 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 150px" }}
      >
        <circle cx="122" cy="108" r="34" fill="#7D4427" />
        <path d="M74 214c8-40 28-62 48-62s40 22 48 62H74Z" fill="#0C513F" />
        <circle cx="210" cy="118" r="30" fill="#B5744B" />
        <path d="M170 214c6-34 22-52 40-52s34 18 40 52h-80Z" fill="#00A859" />
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-2, 3, -2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "282px 118px" }}
      >
        <rect x="248" y="64" width="68" height="110" rx="16" fill="#141414" />
        <rect x="256" y="76" width="52" height="74" rx="8" fill="#DCF0FF" />
        <circle cx="282" cy="112" r="14" fill="#FFD43B" />
        <circle cx="282" cy="162" r="5" fill="#FFF9EB" />
      </motion.g>
    </Frame>
  );
}

export function DriverArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#D9F7E6">
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1 }, hover: { scale: 1.05 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 156px" }}
      >
        <circle cx="256" cy="84" r="28" fill="#5C311B" />
        <path d="M220 176c4-36 20-52 36-52s32 16 36 52h-72Z" fill="#0C513F" />
        <path d="M40 168h146c12 0 22-8 28-20 8-16 24-26 44-26h34l16 26v28H40v-8Z" fill="#FFD43B" />
        <circle cx="96" cy="196" r="18" fill="#141414" />
        <circle cx="190" cy="196" r="18" fill="#141414" />
        <circle cx="96" cy="196" r="8" fill="#FFF9EB" />
        <circle cx="190" cy="196" r="8" fill="#FFF9EB" />
        <rect x="124" y="138" width="44" height="16" rx="5" fill="#0C513F" />
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="96" cy="80" r="18" fill="#00A859" />
        <text x="96" y="86" textAnchor="middle" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fill="#FFF9EB">
          ₦
        </text>
      </motion.g>
    </Frame>
  );
}

export function VendorArt({ className }: ArtProps) {
  const reduce = useReducedMotion();
  return (
    <Frame className={className} bg="#FFE2D1">
      <motion.g
        className="main-subject"
        variants={reduce ? undefined : { rest: { scale: 1 }, hover: { scale: 1.05 } }}
        transition={popSpring}
        style={{ transformOrigin: "180px 148px" }}
      >
        <rect x="46" y="76" width="180" height="130" rx="16" fill="#FFF9EB" />
        <path d="M46 94h180v16H46z" fill="#0C513F" />
        <rect x="70" y="126" width="54" height="40" rx="8" fill="#E25B2D" />
        <rect x="138" y="126" width="54" height="40" rx="8" fill="#FFD43B" />
        <circle cx="272" cy="120" r="36" fill="#7D4427" />
        <path d="M234 214c6-40 22-56 38-56s32 16 38 56h-76Z" fill="#00A859" />
      </motion.g>
      <motion.g
        className="floating-accent"
        animate={reduce ? undefined : { y: [0, -7, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "136px 52px" }}
      >
        <rect x="104" y="38" width="64" height="24" rx="12" fill="#00A859" />
        <text x="136" y="54" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fill="#FFF9EB">
          OPEN
        </text>
      </motion.g>
    </Frame>
  );
}
