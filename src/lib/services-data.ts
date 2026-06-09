import {
  Activity, Apple, Salad, HeartHandshake, Stethoscope,
} from "lucide-react";
import physioImg from "@/assets/service-physiotherapist.jpg";
import dietitianImg from "@/assets/service-dietitian-new.jpg";
import nutritionistImg from "@/assets/service-nutritionist.jpg";
import caregiverImg from "@/assets/service-caregiver-new.jpg";
import attendantImg from "@/assets/service-attendant.jpg";

export type SubService = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  priceFrom: number; // INR per session/hour (₹)
  duration: string;
  bullets: string[];
  conditions: string[];
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  icon: typeof Activity;
  priceFrom: number;
  unit: string;
  benefits: string[];
  whoFor: string[];
  subs: SubService[];
};

export const SERVICES: Service[] = [
  // ───────────────────────── 1. CAREGIVER / ATTENDANT ─────────────────────────
  {
    slug: "caregiver",
    name: "Attendants & Caregivers",
    shortName: "Caregiver",
    tagline: "Compassionate care, around the clock.",
    description: "Trained, police-verified attendants and caregivers for elderly, bedridden, post-op and night-shift care.",
    longDescription:
      "Background-verified, NSDC / GNM trained caregivers for elderly, bedridden and post-surgical patients — at home, in hospital, or 24×7 rotational. Every mate is interviewed, reference-checked and insured.",
    image: caregiverImg,
    icon: HeartHandshake,
    priceFrom: 490,
    unit: "hour",
    benefits: [
      "Police-verified & insured",
      "Ayushman Bharat & senior plans accepted",
      "Live GPS tracking & OTP check-in",
      "Replacement guarantee in 2 hours",
    ],
    whoFor: ["Senior citizens", "Bedridden patients", "Post-discharge families", "Working parents"],
    subs: [
      {
        slug: "elderly-care",
        title: "Elderly Care",
        tagline: "Dignified daily living, at home.",
        description: "Trained caregivers for seniors needing help with bathing, meals, mobility, medication reminders and companionship.",
        priceFrom: 490,
        duration: "per hour",
        bullets: [
          "Bathing, grooming & dressing assistance",
          "Medication reminders & vitals tracking",
          "Meal preparation & feeding support",
          "Companionship, walks & outings",
        ],
        conditions: ["Arthritis", "Hypertension", "Diabetes", "Limited mobility", "Loneliness & isolation"],
      },
      {
        slug: "bedridden-patient-care",
        title: "Bedridden Patient Care",
        tagline: "Specialist care for fully dependent patients.",
        description: "Trained attendants for patients confined to bed — turning, hygiene, feeding, bowel/bladder care and pressure-sore prevention.",
        priceFrom: 590,
        duration: "per hour",
        bullets: [
          "2-hourly position changes & sore prevention",
          "Sponge bath, oral & perineal hygiene",
          "Ryle's tube / PEG feeding assistance",
          "Catheter & diaper management",
        ],
        conditions: ["Stroke (post-acute)", "Spinal cord injury", "End-stage cancer", "Advanced dementia", "Coma recovery"],
      },
      {
        slug: "post-surgery-care",
        title: "Post-Surgery Care",
        tagline: "Discharge to recovery — handled.",
        description: "Structured post-operative attendant care: medication, wound observation, mobility assistance and follow-up coordination.",
        priceFrom: 550,
        duration: "per hour",
        bullets: [
          "Discharge summary review & medicine schedule",
          "Wound observation & infection watch",
          "Walker / crutch transfer support",
          "Doctor follow-up & lab visit coordination",
        ],
        conditions: ["Knee / hip replacement", "Cardiac bypass", "Caesarean recovery", "Cancer surgery", "Abdominal surgery"],
      },
      {
        slug: "icu-trained-attendant",
        title: "ICU-Trained Attendant",
        tagline: "Hospital-grade attendant skill.",
        description: "Attendants trained in critical-care wards — ventilator awareness, suctioning support, tracheostomy hygiene and ICU bedside protocols.",
        priceFrom: 650,
        duration: "per hour",
        bullets: [
          "Tracheostomy & suction support",
          "Ventilator alarm awareness",
          "Critical vitals charting",
          "Aseptic dressing assist",
        ],
        conditions: ["Post-ICU step-down", "Tracheostomy patients", "Long ventilator weaning", "Multi-organ recovery"],
      },
      {
        slug: "dementia-care",
        title: "Dementia & Alzheimer's Care",
        tagline: "Calm, structured, dignified.",
        description: "ARDSI-aligned caregivers using validation therapy, sensory engagement and sundowning protocols for dementia & Alzheimer's patients.",
        priceFrom: 650,
        duration: "per hour",
        bullets: [
          "Validation & reminiscence therapy",
          "Sundowning & agitation management",
          "Safe wandering supervision",
          "Family coaching & respite",
        ],
        conditions: ["Alzheimer's", "Vascular dementia", "Lewy body dementia", "Frontotemporal dementia"],
      },
      {
        slug: "night-shift-caregiver",
        title: "Night Shift Caregiver",
        tagline: "Restful nights for the whole family.",
        description: "Overnight attendants (10 PM – 7 AM) for patients needing toileting, repositioning, medication or supervision through the night.",
        priceFrom: 1990,
        duration: "9-hour shift",
        bullets: [
          "9-hour overnight cover",
          "Toileting & turn-over every 2 hours",
          "Night-time medication doses",
          "Morning handover report",
        ],
        conditions: ["Insomnia in elderly", "Dementia sundowning", "Post-op night cover", "Palliative comfort"],
      },
      {
        slug: "child-caregiver",
        title: "Child Caregiver",
        tagline: "Trained, gentle hands for little ones.",
        description: "Verified caregivers for children — feeding, hygiene, school-readiness and supervision. Special-needs trained mates available.",
        priceFrom: 390,
        duration: "per hour",
        bullets: [
          "Age-appropriate feeding & hygiene",
          "School pickup & homework supervision",
          "Play, reading & activity time",
          "Special-needs / autism trained on request",
        ],
        conditions: ["Working-parent support", "Post-illness convalescence", "Autism & ADHD support", "Premature-birth follow-up"],
      },
      {
        slug: "female-caregiver",
        title: "Female Caregiver",
        tagline: "Comfort-first care for women & seniors.",
        description: "Female-only caregivers for elderly ladies, post-partum mothers and patients who prefer same-gender care.",
        priceFrom: 490,
        duration: "per hour",
        bullets: [
          "Same-gender personal hygiene care",
          "Post-partum mother & newborn support",
          "Companionship & household assistance",
          "Cultural & language match available",
        ],
        conditions: ["Post-partum recovery", "Senior ladies living alone", "Gynae post-op", "Modesty-sensitive families"],
      },
      {
        slug: "male-caregiver",
        title: "Male Caregiver",
        tagline: "Strong, trained hands for transfers & mobility.",
        description: "Male attendants for heavier transfers, mobility support and male patients preferring same-gender personal care.",
        priceFrom: 490,
        duration: "per hour",
        bullets: [
          "Heavy bed-to-chair transfers",
          "Wheelchair & outdoor mobility",
          "Male personal-hygiene care",
          "Lift & stair-climb assistance",
        ],
        conditions: ["Post-stroke transfers", "Spinal injury", "Senior men living alone", "Post-amputation mobility"],
      },
    ],
  },

  // ───────────────────────── 2. PHYSIOTHERAPY ─────────────────────────
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    shortName: "Physio",
    tagline: "Move better. Recover faster.",
    description: "Council-registered physiotherapists for neuro, sports, ortho, pediatric and geriatric rehab — at your home.",
    longDescription:
      "Whether you're rehabilitating after surgery, managing a stroke, recovering from a sports injury or supporting a child with developmental delay, our council-registered physiotherapists deliver evidence-based, hands-on care across Delhi NCR.",
    image: physioImg,
    icon: Activity,
    priceFrom: 890,
    unit: "session",
    benefits: [
      "Council-registered (BPT / MPT)",
      "Same-day home visits",
      "Ayushman Bharat, CGHS, ECHS, TPAs",
      "Custom rehab programs",
    ],
    whoFor: ["Post-op patients", "Stroke survivors", "Athletes", "Children with CP", "Seniors"],
    subs: [
      {
        slug: "neuro-physiotherapy",
        title: "Neuro Physiotherapy",
        tagline: "Specialist care for the nervous system.",
        description: "MPT (Neuro) physios for stroke, Parkinson's, multiple sclerosis, spinal cord injury and traumatic brain injury.",
        priceFrom: 1200,
        duration: "60 min",
        bullets: [
          "Bobath / NDT trained therapists",
          "Gait & balance retraining",
          "Spasticity & tone management",
          "Family handling coaching",
        ],
        conditions: ["Stroke", "Parkinson's", "Multiple sclerosis", "Spinal cord injury", "TBI"],
      },
      {
        slug: "sports-physiotherapy",
        title: "Sports Physiotherapy",
        tagline: "Back on the field, faster.",
        description: "Targeted rehab for ACL tears, hamstring strains, rotator-cuff injuries and athletic overuse syndromes.",
        priceFrom: 950,
        duration: "60 min",
        bullets: [
          "Biomechanical screening",
          "Manual therapy & dry needling",
          "Return-to-sport protocols",
          "Kinesio & rigid taping",
        ],
        conditions: ["ACL / MCL injury", "Tendinopathies", "Muscle strains", "Concussion return-to-play"],
      },
      {
        slug: "ortho-physiotherapy",
        title: "Ortho Physiotherapy",
        tagline: "Joint, bone & muscle recovery.",
        description: "Evidence-based orthopaedic physio for back pain, frozen shoulder, knee OA, cervical spondylosis and fractures.",
        priceFrom: 890,
        duration: "45–60 min",
        bullets: [
          "Manual mobilisation & MET",
          "IFT / TENS / ultrasound therapy",
          "Posture correction program",
          "Home exercise prescription",
        ],
        conditions: ["Low back pain", "Frozen shoulder", "Cervical spondylosis", "Knee osteoarthritis", "Fracture rehab"],
      },
      {
        slug: "pediatric-physiotherapy",
        title: "Pediatric Physiotherapy",
        tagline: "Play-based therapy for little movers.",
        description: "Specialist child physios for cerebral palsy, developmental delay, torticollis and post-orthopaedic rehab in children.",
        priceFrom: 1050,
        duration: "45 min",
        bullets: [
          "NDT & sensory integration",
          "Milestone & gross-motor training",
          "Parent coaching & home program",
          "Toy-based, child-friendly sessions",
        ],
        conditions: ["Cerebral palsy", "Developmental delay", "Torticollis", "Down syndrome", "Post-fracture in children"],
      },
      {
        slug: "geriatric-physiotherapy",
        title: "Geriatric Physiotherapy",
        tagline: "Strength, balance, independence.",
        description: "Senior-focused physio for fall prevention, balance training, arthritis, osteoporosis and post-fall recovery.",
        priceFrom: 890,
        duration: "45 min",
        bullets: [
          "Berg Balance & TUG assessment",
          "Fall-prevention exercises",
          "Joint mobility & arthritis care",
          "Home-safety audit included",
        ],
        conditions: ["Falls & balance loss", "Osteoporosis", "Knee / hip OA", "Post-hip-fracture", "Chronic pain"],
      },
      {
        slug: "post-surgery-rehab",
        title: "Post-Surgery Rehabilitation",
        tagline: "Restore function after surgery.",
        description: "Structured rehab following knee / hip replacement, ACL reconstruction, spinal fusion and rotator-cuff repair.",
        priceFrom: 1050,
        duration: "60 min",
        bullets: [
          "Surgeon-aligned protocols",
          "Wound & scar management",
          "Progressive loading",
          "Walker / gait training",
        ],
        conditions: ["Knee replacement", "Hip replacement", "Spinal fusion", "Shoulder reconstruction", "ACL surgery"],
      },
      {
        slug: "home-exercise-therapy",
        title: "Home Exercise Therapy",
        tagline: "Guided exercise without leaving home.",
        description: "Structured home-exercise programs supervised by a physio — ideal for chronic pain, deconditioning and post-illness fitness.",
        priceFrom: 790,
        duration: "45 min",
        bullets: [
          "Tailored exercise prescription",
          "Resistance band & body-weight work",
          "Progress tracking app",
          "Weekly progression reviews",
        ],
        conditions: ["Chronic back pain", "Post-COVID deconditioning", "Lifestyle weight loss", "Cardiac rehab maintenance"],
      },
    ],
  },

  // ───────────────────────── 3. DIETITIAN ─────────────────────────
  {
    slug: "dietitian",
    name: "Dietitian",
    shortName: "Dietitian",
    tagline: "Clinical nutrition that works.",
    description: "IDA-registered Dietitians (RD) for diabetes, cardiac, renal, pregnancy and weight-loss diet plans.",
    longDescription:
      "Our IDA-registered Dietitians design clinical nutrition plans rooted in Indian kitchens — for diabetes, cardiac, renal, pregnancy and weight management — at home, in clinic or via secure telehealth.",
    image: dietitianImg,
    icon: Apple,
    priceFrom: 1100,
    unit: "consult",
    benefits: [
      "IDA-registered RDs",
      "Region-specific meal plans",
      "Lab interpretation included",
      "WhatsApp follow-up coaching",
    ],
    whoFor: ["Diabetics", "Cardiac patients", "Renal patients", "Expecting mothers", "Weight-loss seekers"],
    subs: [
      {
        slug: "weight-loss-diet",
        title: "Weight Loss Diet",
        tagline: "Sustainable change, no fads.",
        description: "Evidence-based weight management plans combining Indian meals, behaviour coaching and body-composition tracking.",
        priceFrom: 1100,
        duration: "60 min consult",
        bullets: [
          "Body composition (not just weight) tracking",
          "Region-specific Indian meal plans",
          "Habit-stacking coaching",
          "PCOS & GLP-1 medication support",
        ],
        conditions: ["Obesity", "PCOS / PCOD", "Pre-diabetes", "Metabolic syndrome"],
      },
      {
        slug: "diabetes-diet",
        title: "Diabetes Diet",
        tagline: "Carb counting that actually works.",
        description: "Medical nutrition therapy for Type 1, Type 2 and gestational diabetes — built around your kitchen and labs.",
        priceFrom: 1250,
        duration: "60 min consult",
        bullets: [
          "HbA1c-driven meal planning",
          "Carb counting & insulin pairing",
          "Vegetarian & non-veg options",
          "Endocrinologist coordination",
        ],
        conditions: ["Type 1 diabetes", "Type 2 diabetes", "Gestational diabetes", "Pre-diabetes"],
      },
      {
        slug: "cardiac-diet",
        title: "Cardiac Diet",
        tagline: "Heart-smart Indian eating.",
        description: "Post-MI, post-stent and hyperlipidaemia diet plans using DASH and Mediterranean-Indian hybrid approaches.",
        priceFrom: 1250,
        duration: "60 min consult",
        bullets: [
          "Sodium & saturated fat targets",
          "Omega-3 & fibre optimisation",
          "Lipid panel interpretation",
          "Family-meal compatible",
        ],
        conditions: ["Post-MI", "Post-angioplasty", "Hyperlipidaemia", "Hypertension", "Heart failure"],
      },
      {
        slug: "pregnancy-diet",
        title: "Pregnancy Diet",
        tagline: "Two lives, one nourishing plan.",
        description: "Trimester-specific nutrition for healthy weight gain, iron & folate optimisation and gestational diabetes management.",
        priceFrom: 1200,
        duration: "60 min consult",
        bullets: [
          "Trimester-wise calorie & macro targets",
          "Iron, folate, calcium tracking",
          "Morning sickness & food aversions",
          "GDM-friendly Indian meals",
        ],
        conditions: ["Pregnancy", "GDM", "Anaemia in pregnancy", "Hyperemesis gravidarum"],
      },
      {
        slug: "child-nutrition",
        title: "Child Nutrition",
        tagline: "Raising healthy little ones.",
        description: "Growth-focused nutrition plans for kids 0–18 — fussy eaters, food allergies, underweight and teen nutrition.",
        priceFrom: 990,
        duration: "45 min consult",
        bullets: [
          "Growth-chart guided planning",
          "Fussy-eater playbook",
          "Allergy & intolerance planning",
          "Lunchbox makeovers",
        ],
        conditions: ["Fussy eating", "Food allergies", "Failure to thrive", "Childhood obesity", "Teen nutrition"],
      },
      {
        slug: "senior-citizen-diet",
        title: "Senior Citizen Diet",
        tagline: "Strong bones, sharp minds, easy digestion.",
        description: "Age-appropriate nutrition for seniors — protein for muscle, calcium for bones, fibre for gut and texture modification.",
        priceFrom: 1100,
        duration: "60 min consult",
        bullets: [
          "High-protein vegetarian options",
          "Calcium & vitamin D optimisation",
          "Soft / pureed diet planning",
          "Dehydration prevention",
        ],
        conditions: ["Sarcopenia", "Osteoporosis", "Constipation", "Dysphagia", "Diabetes in elderly"],
      },
    ],
  },

  // ───────────────────────── 4. NUTRITIONIST ─────────────────────────
  {
    slug: "nutritionist",
    name: "Nutritionist",
    shortName: "Nutritionist",
    tagline: "Everyday nutrition, expert guidance.",
    description: "Certified nutritionists for clinical, sports, wellness and therapeutic nutrition.",
    longDescription:
      "Our certified nutritionists help Indians, athletes and families build healthy eating patterns that fit real life — without diet culture or guilt.",
    image: nutritionistImg,
    icon: Salad,
    priceFrom: 790,
    unit: "consult",
    benefits: [
      "Certified Practising Nutritionists",
      "Sports & performance focus",
      "Wellness & lifestyle planning",
      "Online and in-home consults",
    ],
    whoFor: ["Athletes", "Wellness-focused adults", "Therapeutic-diet patients", "Plant-based eaters"],
    subs: [
      {
        slug: "clinical-nutrition",
        title: "Clinical Nutrition",
        tagline: "Nutrition as medicine.",
        description: "Condition-specific nutrition plans for diabetes, thyroid, PCOS, IBS, fatty liver and recovery from illness.",
        priceFrom: 990,
        duration: "60 min consult",
        bullets: [
          "Comprehensive intake & labs review",
          "Condition-specific Indian meal plans",
          "Symptom-tracking & follow-up",
          "Physician coordination on request",
        ],
        conditions: ["PCOS", "Hypothyroidism", "Fatty liver", "IBS", "Post-illness recovery"],
      },
      {
        slug: "sports-nutrition",
        title: "Sports Nutrition",
        tagline: "Fuel the performance.",
        description: "Periodised nutrition plans for endurance, strength and team-sport athletes — amateur to elite.",
        priceFrom: 950,
        duration: "60 min consult",
        bullets: [
          "Macro periodisation around training",
          "Race-day & match-day fuelling",
          "Supplement audit",
          "Body composition strategy",
        ],
        conditions: ["Endurance athletes", "Strength sports", "Cricket & football", "CrossFit & Hyrox"],
      },
      {
        slug: "wellness-nutrition",
        title: "Wellness Nutrition",
        tagline: "Eat well, live well.",
        description: "Everyday nutrition coaching for working professionals, busy parents and anyone wanting to feel better — sustainably.",
        priceFrom: 790,
        duration: "45 min consult",
        bullets: [
          "Workday meal planning",
          "Gut, sleep & energy focus",
          "Mindful eating coaching",
          "Family-meal compatible",
        ],
        conditions: ["Low energy", "Poor sleep", "Stress eating", "Lifestyle prevention"],
      },
      {
        slug: "therapeutic-nutrition",
        title: "Therapeutic Nutrition",
        tagline: "Healing through food.",
        description: "Targeted nutrition therapy for inflammation, autoimmune conditions, gut healing and oncology recovery.",
        priceFrom: 1100,
        duration: "60 min consult",
        bullets: [
          "Anti-inflammatory protocols",
          "Elimination & re-introduction diets",
          "Gut-healing meal sequences",
          "Cancer recovery nutrition",
        ],
        conditions: ["Autoimmune disease", "Crohn's / UC", "Coeliac", "Oncology recovery", "Chronic inflammation"],
      },
    ],
  },

  // ───────────────────────── 5. HOME NURSING ─────────────────────────
  {
    slug: "home-nursing",
    name: "Home Nursing Care",
    shortName: "Nursing",
    tagline: "Hospital-grade nursing at home.",
    description: "GNM / B.Sc nurses for ICU, injections, wound care, catheter, ventilator and newborn nursing — at home.",
    longDescription:
      "Our GNM and B.Sc-qualified nurses bring hospital-grade nursing into your home — from one-off injections to 24×7 ventilator care. Every nurse is INC-registered, insured and trained in NABH home-healthcare protocols.",
    image: attendantImg,
    icon: Stethoscope,
    priceFrom: 350,
    unit: "visit",
    benefits: [
      "GNM / B.Sc registered nurses",
      "INC-verified credentials",
      "24×7 emergency dispatch",
      "NABH home-care protocols",
    ],
    whoFor: ["Post-discharge patients", "Ventilator patients", "Newborn families", "Long-term wound care"],
    subs: [
      {
        slug: "icu-nursing",
        title: "ICU Nursing at Home",
        tagline: "Critical care in your own room.",
        description: "Critical-care trained nurses for ventilator, tracheostomy, multi-drug infusion and continuous monitoring at home.",
        priceFrom: 1500,
        duration: "12-hour shift",
        bullets: [
          "Ventilator & BiPAP management",
          "Tracheostomy & suctioning",
          "IV infusion & inotrope titration",
          "Continuous vitals monitoring",
        ],
        conditions: ["Post-ICU step-down", "Long-term ventilation", "Stroke critical phase", "Multi-organ recovery"],
      },
      {
        slug: "injection-services",
        title: "Injection Services",
        tagline: "Safe, sterile, on time.",
        description: "Single or course injections at home — IV, IM and subcutaneous — for antibiotics, vaccines, insulin and hormonal therapies.",
        priceFrom: 350,
        duration: "per visit",
        bullets: [
          "Aseptic technique & sharps disposal",
          "IV / IM / SC injections",
          "Insulin & GLP-1 training",
          "Course scheduling & reminders",
        ],
        conditions: ["IV antibiotics", "Vaccinations", "Insulin therapy", "Hormonal injections", "Iron sucrose infusions"],
      },
      {
        slug: "dressing-wound-care",
        title: "Dressing & Wound Care",
        tagline: "Specialist wound management at home.",
        description: "Trained nurses for post-op dressings, diabetic foot ulcers, pressure sores and chronic wound care.",
        priceFrom: 450,
        duration: "per visit",
        bullets: [
          "Sterile dressing & debridement",
          "Diabetic foot care",
          "Pressure sore (bedsore) management",
          "VAC dressing support",
        ],
        conditions: ["Post-op wounds", "Diabetic foot ulcers", "Pressure sores", "Burns", "Chronic ulcers"],
      },
      {
        slug: "catheter-care",
        title: "Catheter Care",
        tagline: "Hygienic, dignified urinary care.",
        description: "Urinary catheter insertion, removal, change and care — Foley, suprapubic and intermittent catheterisation.",
        priceFrom: 550,
        duration: "per visit",
        bullets: [
          "Foley catheter insertion & change",
          "Suprapubic catheter care",
          "Bladder wash & irrigation",
          "Infection prevention training",
        ],
        conditions: ["Post-prostate surgery", "Urinary retention", "Spinal cord injury", "Long-term immobility"],
      },
      {
        slug: "postoperative-nursing",
        title: "Postoperative Nursing",
        tagline: "Hospital discharge to full recovery.",
        description: "Skilled nurses for post-surgery wound care, drain management, medication and recovery monitoring at home.",
        priceFrom: 1200,
        duration: "12-hour shift",
        bullets: [
          "Drain & stoma management",
          "IV medication administration",
          "Wound & vital monitoring",
          "Surgeon coordination",
        ],
        conditions: ["Cardiac surgery", "Cancer surgery", "Caesarean", "Joint replacement", "Abdominal surgery"],
      },
      {
        slug: "ventilator-nursing",
        title: "Ventilator Nursing",
        tagline: "Continuous, trained ventilator care.",
        description: "Specialist nurses for invasive and non-invasive ventilation at home — settings checks, suction and emergency response.",
        priceFrom: 1800,
        duration: "12-hour shift",
        bullets: [
          "Ventilator settings monitoring",
          "Airway suctioning",
          "ABG sample handling",
          "Emergency response protocol",
        ],
        conditions: ["Long-term ventilation", "ALS / MND", "Post-tracheostomy", "Severe COPD"],
      },
      {
        slug: "newborn-baby-care",
        title: "Newborn Baby Care",
        tagline: "Confident care for your first days home.",
        description: "Neonatal-trained nurses for newborn bathing, feeding, jaundice phototherapy support and mother coaching.",
        priceFrom: 1100,
        duration: "12-hour shift",
        bullets: [
          "Newborn bathing & cord care",
          "Latching & feeding support",
          "Jaundice & vitals monitoring",
          "Mother lactation coaching",
        ],
        conditions: ["Newborn 0–3 months", "Premature babies", "Neonatal jaundice", "Twins / multiples", "C-section recovery"],
      },
    ],
  },
];

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const findSub = (serviceSlug: string, subSlug: string) =>
  findService(serviceSlug)?.subs.find((s) => s.slug === subSlug);
