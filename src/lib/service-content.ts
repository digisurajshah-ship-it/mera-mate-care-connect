// Extended SEO content for each service: long-form intro, conditions treated,
// process steps, city coverage, and keyword sets. Rendered on /services/:slug.

export type ServiceContent = {
  keywords: string;
  intro: string[];          // 2-3 paragraphs
  conditions: { title: string; items: string[] }[];
  process: { step: string; title: string; body: string }[];
  cities: string[];
};

const CITIES_DEFAULT = [
  "Delhi", "Delhi NCR", "Noida", "Gurgaon", "Greater Noida",
  "Gurgaon", "Noida", "Greater Noida", "Noida", "Gurgaon", "Greater Noida", "Noida",
];

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  physiotherapy: {
    keywords:
      "physiotherapy at home, home physiotherapy India, physiotherapist near me, home physio Delhi, home physio Delhi, home physio Noida, home physio Gurgaon, home physio Greater Noida, home physio Gurgaon, post-surgery rehab at home, stroke rehabilitation home visit, sports injury physio, knee replacement physio, frozen shoulder physiotherapy, back pain physiotherapy home, paediatric physiotherapy, geriatric physiotherapy, neurological physiotherapy India, CGHS empanelled physiotherapist, Ayushman Bharat physiotherapy",
    intro: [
      "Mera Mate brings council-registered physiotherapists to your doorstep across India — from Connaught Place high-rises to Noida tech parks and Greater Noida societies. Every physio carries a BPT or MPT degree, is registered with the State Paramedical Council, and is background-verified before joining our network. The average arrival time across Delhi NCR is 12 minutes.",
      "We treat the full musculoskeletal and neurological spectrum: post-orthopaedic surgery (knee, hip, ACL, spine), stroke and Parkinson's rehab, sports injuries, frozen shoulder, cervical and lumbar pain, sciatica, and chronic conditions like arthritis. Sessions span the full clinical toolkit — manual therapy, dry needling, ultrasound and TENS electrotherapy, laser therapy, traction, kinesiology taping, chest physiotherapy and exercise prescription — with progress tracked digitally so your family sees recovery move in real time.",
      "Mera Mate physiotherapy is empanelled for Ayushman Bharat PM-JAY, CGHS, ECHS and most major TPAs, with detailed clinical reports for reimbursement. Pay per session, in a recovery pack, or through your insurer — and cancel free up to 2 hours before any visit.",
    ],
    conditions: [
      {
        title: "Orthopaedic & post-surgical",
        items: ["Knee & hip replacement", "ACL/MCL reconstruction", "Spine surgery", "Fracture rehab", "Rotator-cuff repair", "Frozen shoulder"],
      },
      {
        title: "Neurological",
        items: ["Stroke recovery", "Parkinson's disease", "Spinal-cord injury", "Bell's palsy", "Multiple sclerosis", "Paediatric cerebral palsy"],
      },
      {
        title: "Pain & lifestyle",
        items: ["Lower back & sciatica", "Cervical spondylosis", "Sports injuries", "Posture correction", "Pregnancy & postpartum", "Arthritis & joint pain"],
      },
    ],
    process: [
      { step: "01", title: "Tell us what hurts", body: "Share symptoms, location and any reports in the app. Our care team triages within minutes." },
      { step: "02", title: "Physio at your door in 12 min", body: "A nearby council-registered physio is dispatched. They arrive with portable equipment ready." },
      { step: "03", title: "Assessment + first treatment", body: "Movement screen, hands-on therapy and a personalised home-exercise plan delivered in your first session." },
      { step: "04", title: "Track recovery", body: "Digital progress tracking, same physio every visit, and a free reassessment at session 5." },
    ],
    cities: CITIES_DEFAULT,
  },

  dietitian: {
    keywords:
      "dietitian at home India, online dietitian consultation, best dietitian Delhi, dietitian Delhi, dietitian Noida, diabetes diet plan, PCOS diet plan India, weight loss dietitian, clinical dietitian, IDA registered dietitian, therapeutic diet, renal diet plan, cardiac diet, thyroid diet plan, Indian diet plan for weight loss, post-bariatric dietitian, gestational diabetes diet, fatty liver diet, home dietitian consultation, dietitian near me",
    intro: [
      "Our IDA-registered dietitians design diet plans that work with your kitchen, your region and your routine — not against them. North Indian, South Indian, Bengali, Gujarati, Jain, vegetarian, eggetarian or non-veg: your plan is built around the food you actually eat, with portion guidance, swap suggestions, grocery lists and family-meal compatibility.",
      "We support the full clinical spectrum: Type 1 & Type 2 diabetes, PCOS/PCOD, hypothyroidism, fatty liver (NAFLD), CKD and renal diets, cardiac diets, gestational diabetes, paediatric nutrition, post-bariatric recovery and sustainable weight management. Every plan is coordinated with your treating physician where needed, and lab values are interpreted at every review.",
      "Sessions begin with a home or video consult, followed by weekly WhatsApp coaching and a fresh plan every fortnight. No supplement sales, no detox fads — just sustainable Indian nutrition science backed by your dietitian's clinical training.",
    ],
    conditions: [
      {
        title: "Metabolic & endocrine",
        items: ["Type 1 & Type 2 diabetes", "PCOS / PCOD", "Hypothyroidism", "Insulin resistance", "Metabolic syndrome", "Gestational diabetes"],
      },
      {
        title: "Therapeutic diets",
        items: ["Renal / CKD diet", "Cardiac diet", "Fatty liver (NAFLD)", "IBS & gut health", "Post-bariatric", "Cancer nutrition"],
      },
      {
        title: "Wellness & life-stage",
        items: ["Weight loss & maintenance", "Pregnancy & postpartum", "Paediatric & teen nutrition", "Senior nutrition", "Sports & athlete plans", "Vegetarian protein optimisation"],
      },
    ],
    process: [
      { step: "01", title: "Detailed intake", body: "60-min consult: medical history, lifestyle, food preferences, recent labs and goals." },
      { step: "02", title: "Personalised 7-day plan", body: "Region-specific meal plan with portions, swaps and a printable grocery list — in your inbox within 48 hours." },
      { step: "03", title: "Weekly coaching", body: "WhatsApp check-ins, photo food logs and quick course-corrections from your dietitian." },
      { step: "04", title: "Fortnightly reviews", body: "Progress measured, plan refreshed, and labs re-interpreted as new reports come in." },
    ],
    cities: CITIES_DEFAULT,
  },

  nutritionist: {
    keywords:
      "nutritionist India, sports nutritionist, paediatric nutritionist, family nutrition plan, sports nutrition India, gym nutritionist Delhi Noida Gurgaon, weight loss nutritionist, kids nutrition, athlete diet plan, supplement guidance India, performance nutrition, cricket nutritionist, marathon nutritionist, online nutritionist consultation",
    intro: [
      "Mera Mate nutritionists are accredited specialists in performance, family and paediatric nutrition. Where dietitians lead on clinical disease management, our nutritionists focus on wellness — getting stronger, leaner, faster, or simply feeding your family better — with plans designed for Indian kitchens and lifestyles.",
      "We work with weekend runners and CrossFitters, cricket and football academies, IT professionals juggling shift work, and busy parents who want their kids to eat better without daily battles. Supplement guidance is brand-neutral: if you don't need it, we'll tell you.",
      "Sessions are delivered at home or over secure video, with WhatsApp follow-ups, recipe libraries, school lunchbox planners and bi-weekly check-ins so the plan adapts as you do.",
    ],
    conditions: [
      {
        title: "Sport & performance",
        items: ["Endurance fuelling (running, cycling)", "Strength & hypertrophy", "Team-sport nutrition", "Recovery & hydration", "Body-composition cuts", "Legal supplement guidance"],
      },
      {
        title: "Family & paediatric",
        items: ["Fussy eaters", "Allergy & intolerance", "Growth-chart concerns", "Teen nutrition", "School lunchbox plans", "Lactose & gluten plans"],
      },
      {
        title: "Lifestyle",
        items: ["Sustainable weight loss", "Corporate / desk-job plans", "Plant-forward eating", "Travel nutrition", "Shift-work fuelling", "Festival / wedding prep"],
      },
    ],
    process: [
      { step: "01", title: "Goal-setting consult", body: "Training load, sleep, lifestyle and goals reviewed in a 60-min home or video session." },
      { step: "02", title: "Macro & meal plan", body: "Personalised macro targets, meal timing and Indian-kitchen meal plan delivered within 48 hours." },
      { step: "03", title: "Bi-weekly check-ins", body: "Photo logs, body-comp tracking and rapid plan tweaks via WhatsApp." },
      { step: "04", title: "Quarterly reset", body: "Plan refreshed with new goals, seasonal foods and training-phase changes." },
    ],
    cities: CITIES_DEFAULT,
  },

  caregiver: {
    keywords:
      "caregiver at home India, home caregiver Delhi, caregiver Delhi, caregiver Noida, 24/7 caregiver, live-in caregiver India, elderly caregiver, female caregiver, male caregiver, caregiver for parents, post hospital caregiver, dementia caregiver, bed-ridden patient caregiver, background verified caregiver, caregiver near me, hire caregiver online, monthly caregiver India",
    intro: [
      "Mera Mate caregivers are the trained, background-verified hands and presence your parents deserve when family can't be there 24/7. Aadhaar, address, police-record and reference checks are mandatory before joining. Every caregiver is re-verified annually and supervised by a senior nurse.",
      "Care covers bathing, dressing, toileting, mobility & transfer support, medication reminders, light meal prep, companionship and basic vitals. Hourly visits, 12-hour day or night shifts, weekly cover, and full 24/7 live-in plans are all available — with the same primary caregiver and a trained backup, so continuity is built in.",
      "NRI families get weekly written reports, a dedicated WhatsApp group with the care team, and a monthly video review. If a caregiver is ever unwell or delayed, our dispatch team sends a verified backup at no charge — typically within 30 minutes.",
    ],
    conditions: [
      {
        title: "Daily living support",
        items: ["Bathing & grooming", "Toileting & continence", "Dressing & mobility", "Bed-to-chair transfers", "Meal preparation", "Companionship & conversation"],
      },
      {
        title: "Health support",
        items: ["Medication reminders", "Basic vitals (BP, sugar)", "Wound observation", "Physio exercise support", "Post-hospital recovery", "Diabetic foot care"],
      },
      {
        title: "Specialised plans",
        items: ["Dementia & Alzheimer's", "Parkinson's care", "Stroke recovery", "Bed-ridden patients", "Post-surgery convalescence", "Palliative companionship"],
      },
    ],
    process: [
      { step: "01", title: "Care needs call", body: "10-min call to understand who you're caring for, the shift pattern needed and any specialist requirements." },
      { step: "02", title: "Matched & verified caregiver", body: "Primary caregiver + trained backup assigned, with photos, training history and verification status shared upfront." },
      { step: "03", title: "First-day handover", body: "Our care lead supervises the first shift, builds the care plan with the family and sets WhatsApp reporting cadence." },
      { step: "04", title: "Ongoing supervision", body: "Senior nurse reviews care every 30 days. Backup caregiver guaranteed if your primary is unwell." },
    ],
    cities: CITIES_DEFAULT,
  },

  "patient-attendant": {
    keywords:
      "patient attendant India, hospital attendant, bedside attendant, 24x7 hospital attendant, ward attendant, post discharge attendant, female patient attendant, male patient attendant, attendant for Apollo Fortis Max, hire patient attendant Delhi Noida Gurgaon, hospital ka attendant, attendant near me",
    intro: [
      "When a family member is admitted, you need a trained pair of hands at the bedside — fast. Mera Mate patient attendants are dispatched to any hospital across Delhi NCR (Apollo, Fortis, Max, Manipal, Medanta, AIIMS, government hospitals, local nursing homes) typically within 2–4 hours of booking.",
      "Attendants provide non-clinical bedside support: patient mobility, hygiene, feeding, fetching reports, communicating with nursing staff, and giving the family a chance to rest. When clinical care is needed — Ryle's tube insertion, Foley catheter care, IV cannula and infusion, wound dressing, injections, suture removal, ABG collection, ECG or chemo-port handling — our nurse tier steps in seamlessly, so you book one number and get the right skill at the bedside.",
      "Language matters at the bedside. Tell us your preference — Hindi, English, Marathi, Kannada, Tamil, Telugu, Bengali — and we'll match accordingly. 12-hour shifts, 24/7 two-attendant rotations and post-discharge home support are all available.",
    ],
    conditions: [
      {
        title: "Hospital bedside",
        items: ["ICU step-down wards", "Post-operative recovery", "Long admissions", "Maternity & post-partum", "Oncology wards", "Elderly admissions"],
      },
      {
        title: "Mobility & comfort",
        items: ["Bed-to-wheelchair transfer", "Walking assistance", "Bathing & sponge bath", "Positioning & bedsore prevention", "Toileting & catheter care", "Feeding assistance"],
      },
      {
        title: "Post-discharge",
        items: ["Home transition support", "Wound & catheter monitoring", "Mobility & physio aid", "Medication tracking", "Coordination with treating team", "Family respite cover"],
      },
    ],
    process: [
      { step: "01", title: "Tell us the hospital", body: "Hospital name, ward, patient condition and shift preference — booked from the app or by phone." },
      { step: "02", title: "Attendant at the bedside", body: "Verified attendant dispatched within 2–4 hours (same day) or scheduled 24 hours ahead for planned admissions." },
      { step: "03", title: "Care + family updates", body: "WhatsApp updates to the family group through the shift. Hand-off notes shared with nursing staff." },
      { step: "04", title: "Backup guaranteed", body: "If your attendant needs replacement mid-shift, a verified backup is sent immediately at no charge." },
    ],
    cities: CITIES_DEFAULT,
  },

  "elder-care": {
    keywords:
      "elder care India, senior care services, home elder care Delhi Noida Gurgaon, dementia care India, palliative care home, geriatric care manager, NRI parents care, senior wellness visit, monthly senior care plan, Alzheimer's care, elder care specialist, parent care for NRI, 24/7 elder care, hospice support India",
    intro: [
      "Mera Mate elder care is built for Indian families — and especially for NRI families who want their parents looked after with dignity, even from across the world. A senior nurse or trained geriatric-care manager is assigned as your single point of contact, building a holistic plan covering medication, mobility, nutrition, mental health and emergency response.",
      "Our model is built around seven pillars of senior wellness — physical, emotional, social, intellectual, occupational, spiritual and environmental — so care isn't just about clinical visits, it's about a fuller life at home. Specialised programs cover dementia and Alzheimer's (using validated techniques like reminiscence and structured routines), Parkinson's, stroke recovery, and end-of-life palliative support coordinated with palliative physicians. A safe-home audit is included for fall and wandering risk.",
      "Every monthly-plan family gets a 24×7 helpline staffed by our nursing team. We triage, dispatch a caregiver or nurse, and coordinate hospital transfers and medical equipment on rent (oxygen concentrators, BiPAP, hospital beds, wheelchairs) when needed. Weekly written reports, a dedicated WhatsApp group and a monthly family video review keep NRI children fully in the loop.",
    ],
    conditions: [
      {
        title: "Cognitive & neurological",
        items: ["Dementia & Alzheimer's", "Parkinson's disease", "Stroke recovery", "Mild cognitive impairment", "Behavioural support", "Safe-home audit"],
      },
      {
        title: "Chronic conditions",
        items: ["Diabetes management", "Hypertension & cardiac", "Arthritis & mobility", "COPD & respiratory", "Diabetic foot care", "Vision & hearing support"],
      },
      {
        title: "End-of-life & respite",
        items: ["Palliative care at home", "Hospice coordination", "Family respite cover", "Overnight presence", "Bereavement support", "Cultural & spiritual sensitivity"],
      },
    ],
    process: [
      { step: "01", title: "Geriatric assessment", body: "Full home wellness visit: vitals, medication audit, fall-risk screen, mental-state check and family interview." },
      { step: "02", title: "Specialist-built plan", body: "Lead specialist writes a holistic care plan covering medical, social and emergency needs — reviewed with the family." },
      { step: "03", title: "Coordinated daily care", body: "Caregivers, physios, dietitians and doctors all coordinated through one specialist and one WhatsApp group." },
      { step: "04", title: "24×7 emergency line", body: "Round-the-clock helpline, monthly family video reviews and care-plan refresh every 30 days." },
    ],
    cities: CITIES_DEFAULT,
  },
};

SERVICE_CONTENT["elder-care-specialist"] = SERVICE_CONTENT["elder-care"];
