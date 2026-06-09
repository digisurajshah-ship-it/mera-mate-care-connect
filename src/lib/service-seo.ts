// Per-service SEO content: FAQs + pricing tiers.
// Powers unique landing-page content for each service URL.

export type PricingTier = {
  name: string;
  price: number;        // INR
  unit: string;         // e.g. "session", "hour", "day", "month"
  highlight?: boolean;
  includes: string[];
};

export type FAQ = { q: string; a: string };

export type ServiceSEO = {
  pricing: PricingTier[];
  faqs: FAQ[];
};

export const SERVICE_SEO: Record<string, ServiceSEO> = {
  physiotherapy: {
    pricing: [
      {
        name: "Single Session",
        price: 890,
        unit: "session",
        includes: [
          "60-min assessment + treatment",
          "Council-registered physiotherapist",
          "Home visit anywhere in city",
          "Digital exercise plan",
        ],
      },
      {
        name: "Recovery Pack",
        price: 7990,
        unit: "10 sessions",
        highlight: true,
        includes: [
          "10 sessions over 4–8 weeks",
          "Same physio every visit",
          "Progress tracking app",
          "Free reassessment at session 5",
          "Saves ₹910 vs single sessions",
        ],
      },
      {
        name: "Insurance / Corporate",
        price: 0,
        unit: "as per plan",
        includes: [
          "Ayushman Bharat, CGHS & ECHS",
          "TPA cashless wherever empanelled",
          "Detailed clinical reports",
          "GST invoice for reimbursement",
        ],
      },
    ],
    faqs: [
      { q: "How quickly can a physiotherapist reach me?", a: "In Delhi NCR — Delhi, Noida, Greater Noida and Gurgaon — the average arrival time is 12 minutes for on-demand bookings and within 2 hours for scheduled visits." },
      { q: "Are your physiotherapists qualified?", a: "Every physio is registered with the relevant State Paramedical Council, holds a BPT or MPT degree from a recognised university, and clears our internal background and credential checks before joining the network." },
      { q: "Do you accept Ayushman Bharat or insurance?", a: "Yes. We're aligned with Ayushman Bharat PM-JAY, CGHS, ECHS and most major TPAs (Star, HDFC ERGO, ICICI Lombard, Niva Bupa). Cashless availability depends on city and policy — share your card at booking and our team confirms eligibility." },
      { q: "What conditions do you treat at home?", a: "Post-surgery rehab (knee/hip replacement, ACL, spine), stroke and neurological recovery, frozen shoulder, back & neck pain, sports injuries, paediatric and geriatric mobility, and chronic conditions like Parkinson's or arthritis." },
      { q: "Do I need a doctor's referral?", a: "No referral is required for most musculoskeletal complaints. For post-surgical or neurological cases we ask for your discharge summary so the physio can build a safe, evidence-based program." },
    ],
  },

  dietitian: {
    pricing: [
      {
        name: "Initial Consultation",
        price: 1290,
        unit: "60-min consult",
        includes: [
          "Detailed dietary history",
          "Body composition review",
          "Personalised 7-day meal plan",
          "WhatsApp follow-up for 7 days",
        ],
      },
      {
        name: "3-Month Program",
        price: 8990,
        unit: "12 weeks",
        highlight: true,
        includes: [
          "Weekly 1:1 video / home consults",
          "Adaptive meal plans (Indian regional)",
          "Lab interpretation & macros",
          "Recipe library + grocery lists",
          "Saves 30% vs pay-per-visit",
        ],
      },
      {
        name: "Clinical / Therapeutic",
        price: 1490,
        unit: "session",
        includes: [
          "Diabetes, PCOS, renal, cardiac diets",
          "Coordinated with your physician",
          "Insurance & TPA invoicing",
          "Family-meal compatibility",
        ],
      },
    ],
    faqs: [
      { q: "Are your dietitians IDA-registered?", a: "Yes — every dietitian on Mera Mate is registered with the Indian Dietetic Association (IDA) and holds a postgraduate qualification in Nutrition & Dietetics from a recognised institute." },
      { q: "Do you build Indian regional meal plans?", a: "Always. Plans are designed around your kitchen, region (North Indian, South Indian, Bengali, Gujarati, Jain, etc.), budget and family-meal pattern — not Western templates." },
      { q: "Can you help with diabetes, PCOS or thyroid?", a: "Yes. Our clinical dietitians create therapeutic plans for Type 1/2 diabetes, PCOS/PCOD, hypothyroidism, fatty liver, CKD and post-bariatric care, coordinated with your treating doctor." },
      { q: "How are sessions delivered?", a: "Your first consult is at home or via secure video — your choice. Follow-ups are typically video + WhatsApp support, with a monthly home visit if you're on the 3-month program." },
      { q: "Will I have to give up rice or roti?", a: "No. Sustainable plans work with the foods you already eat. Portions, combinations and timing are tuned to your goals — not deprivation." },
    ],
  },

  nutritionist: {
    pricing: [
      {
        name: "Performance Consult",
        price: 1190,
        unit: "session",
        includes: [
          "Goal & training-load review",
          "Macro & micronutrient plan",
          "Supplement guidance",
          "Hydration protocol",
        ],
      },
      {
        name: "Athlete / Family Plan",
        price: 6490,
        unit: "8 weeks",
        highlight: true,
        includes: [
          "Bi-weekly check-ins",
          "Pre/post-training nutrition",
          "Body-composition tracking",
          "Recipe & meal-prep library",
        ],
      },
      {
        name: "Paediatric Nutrition",
        price: 1390,
        unit: "session",
        includes: [
          "Growth-chart interpretation",
          "Fussy-eater strategies",
          "Allergy & intolerance care",
          "School lunchbox planner",
        ],
      },
    ],
    faqs: [
      { q: "What's the difference between a dietitian and a nutritionist?", a: "Dietitians are clinically trained for medical nutrition therapy (diabetes, renal, cardiac). Nutritionists at Mera Mate focus on wellness, sports, weight and family nutrition. Both hold accredited qualifications — we'll match you to the right one." },
      { q: "Do you work with athletes and gym-goers?", a: "Yes. Our sports nutritionists work with weekend runners, cricket academies, CrossFit athletes and professionals. Plans cover pre/post-training fuelling, recovery, hydration and legal supplementation." },
      { q: "Can my child see a nutritionist?", a: "Yes. Our paediatric nutritionists support children from weaning through teen years — including fussy eating, lactose/gluten intolerance, growth concerns and adolescent sports." },
      { q: "Do you sell supplements?", a: "No. We're product-neutral. If a supplement is genuinely useful we'll recommend a brand-agnostic option you can buy yourself. Your wallet stays in your pocket." },
    ],
  },

  caregiver: {
    pricing: [
      {
        name: "Hourly Care",
        price: 290,
        unit: "hour",
        includes: [
          "Minimum 4-hour visit",
          "Background-verified caregiver",
          "Bathing, dressing, mobility",
          "Meal prep & medication reminders",
        ],
      },
      {
        name: "12-Hour Live-In",
        price: 1490,
        unit: "12-hour shift",
        highlight: true,
        includes: [
          "Day or night shift",
          "Same caregiver continuity",
          "Mobility, hygiene, companionship",
          "Daily care log shared with family",
          "Backup caregiver on standby",
        ],
      },
      {
        name: "24/7 Live-In",
        price: 28000,
        unit: "month",
        includes: [
          "Rotating two-caregiver model",
          "Includes weekly day-off cover",
          "Care-plan review every 30 days",
          "Senior nurse supervision",
        ],
      },
    ],
    faqs: [
      { q: "Are your caregivers background-verified?", a: "Yes. Every caregiver clears Aadhaar verification, address & reference checks, a police-record check, and an in-person interview before joining. We re-verify annually." },
      { q: "Can I get the same caregiver every shift?", a: "Yes — continuity is the default. We assign a primary caregiver plus one trained backup, so the same familiar face shows up shift after shift." },
      { q: "What tasks do caregivers cover?", a: "Bathing, grooming, toileting, mobility & transfer support, medication reminders, light meal preparation, companionship, and basic vitals monitoring. Clinical procedures are handled by our nursing tier." },
      { q: "Can I book just for a few days?", a: "Yes. Hourly, 12-hour shifts, weekly, and monthly plans are all available — no long-term contract required. Many families start with a short trial." },
      { q: "What if the caregiver doesn't show up?", a: "Our dispatch team monitors every shift. If a caregiver is delayed or unwell, a verified backup is dispatched immediately — typically within 30 minutes — at no extra cost." },
    ],
  },

  "patient-attendant": {
    pricing: [
      {
        name: "Hospital Attendant",
        price: 1290,
        unit: "12-hour shift",
        includes: [
          "Bedside support in any hospital",
          "Patient mobility & hygiene",
          "Coordination with nursing staff",
          "Meal & medication assistance",
        ],
      },
      {
        name: "24/7 Attendant",
        price: 2490,
        unit: "24 hours",
        highlight: true,
        includes: [
          "Two-attendant rotation",
          "Hospital OR home setting",
          "Family WhatsApp updates",
          "Backup attendant guaranteed",
          "Best value for long admissions",
        ],
      },
      {
        name: "Post-Discharge",
        price: 990,
        unit: "12-hour shift",
        includes: [
          "Home transition support",
          "Wound & catheter monitoring",
          "Mobility & physio assistance",
          "Coordination with treating doctor",
        ],
      },
    ],
    faqs: [
      { q: "Can attendants work in any hospital?", a: "Yes. Our attendants serve in all major hospital networks — Apollo, Fortis, Max, Manipal, Medanta, AIIMS, government hospitals and local nursing homes — across Delhi NCR." },
      { q: "What's the difference from a nurse?", a: "Attendants provide non-clinical bedside support: mobility, hygiene, feeding, fetching, and communication with hospital staff. Clinical tasks (injections, dressings, IV) are handled by our nurses, available separately." },
      { q: "How fast can you arrange one?", a: "Same day, typically within 2–4 hours of booking. For planned admissions, schedule 24 hours ahead and we'll have your attendant at the ward when you arrive." },
      { q: "Will the attendant speak my language?", a: "Yes. Tell us your preferred language at booking — Hindi, English, Marathi, Kannada, Tamil, Telugu, Bengali and more — and we'll match accordingly." },
      { q: "What if we need a replacement mid-shift?", a: "Just message dispatch. A verified backup is sent immediately at no charge, and the handover happens at the bedside so care continues without a gap." },
    ],
  },

  "elder-care": {
    pricing: [
      {
        name: "Wellness Visit",
        price: 1490,
        unit: "visit",
        includes: [
          "Full geriatric assessment",
          "Vitals, medication audit, fall-risk",
          "Family care-plan report",
          "Follow-up call after 7 days",
        ],
      },
      {
        name: "Monthly Care Plan",
        price: 12990,
        unit: "month",
        highlight: true,
        includes: [
          "4 home visits / month",
          "24×7 emergency helpline",
          "Medication & appointment management",
          "Coordinated GP, physio, diet care",
          "Monthly family video review",
        ],
      },
      {
        name: "Dementia & Palliative",
        price: 18990,
        unit: "month",
        includes: [
          "Specialist-led care plan",
          "Trained dementia caregiver hours",
          "Symptom-comfort positioning",
          "Family respite & bereavement support",
        ],
      },
    ],
    faqs: [
      { q: "What does 'elder care specialist' actually do?", a: "Our specialists are senior nurses or trained geriatric-care managers. They build a holistic plan covering medication, mobility, nutrition, mental health and emergencies — and coordinate every caregiver, physio and doctor your parent needs." },
      { q: "We live abroad. Can you keep us updated?", a: "Yes. NRI families are a big part of who we serve. You get weekly written reports, a dedicated WhatsApp group with the care team, and a monthly video review with the lead specialist." },
      { q: "Do you handle dementia or Alzheimer's care?", a: "Yes. Our dementia program pairs a specialist with trained caregivers using validated techniques (reminiscence, redirection, structured routines) plus a safe-home audit for fall and wandering risk." },
      { q: "Can you arrange palliative or end-of-life support?", a: "Yes — with dignity. We coordinate with palliative physicians for symptom comfort, provide trained presence at home, support family respite and overnight cover, and follow up after bereavement." },
      { q: "Is there an emergency line?", a: "Every monthly-plan family gets a 24×7 helpline staffed by our nursing team. We triage, dispatch a caregiver or nurse, and coordinate hospital transfers when needed." },
    ],
  },
};

// elder-care-specialist alias points to the same content
SERVICE_SEO["elder-care-specialist"] = SERVICE_SEO["elder-care"];
