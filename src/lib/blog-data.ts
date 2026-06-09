// Mera Mate blog: SEO-focused home healthcare articles for Delhi NCR.

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;          // ISO
  readMinutes: number;
  image: string;         // Unsplash CDN
  keywords: string;
  // Body is markdown-lite: array of paragraphs / headings.
  body: { type: "p" | "h2" | "h3" | "ul"; text?: string; items?: string[] }[];
};

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "physiotherapy-at-home-delhi-ncr-guide",
    title: "Physiotherapy at Home in Delhi NCR: A Complete 2026 Guide",
    excerpt:
      "Costs, conditions treated, how home physio compares to clinic visits, and what to expect on the first session across Delhi, Noida, Gurgaon and Greater Noida.",
    category: "Physiotherapy",
    author: "Dr. Anjali Mehra, PT",
    date: "2026-04-12",
    readMinutes: 9,
    image: u("1559757148-5c350d0d3c56"),
    keywords:
      "physiotherapy at home delhi, home physio noida, physiotherapist near me gurgaon, home visit physio greater noida, physio cost delhi ncr, post surgery rehab at home",
    body: [
      { type: "p", text: "Home physiotherapy has become the default for post-surgery rehabilitation, stroke recovery and chronic pain management across Delhi NCR. With traffic, parking and crowded OPDs, the calculus of bringing a council-registered physiotherapist to your door simply makes sense — particularly for elderly parents and post-operative patients." },
      { type: "h2", text: "When does home physiotherapy make sense?" },
      { type: "p", text: "Any condition where movement is painful, transport is risky, or continuity matters more than equipment access. Knee replacements, hip fractures, frozen shoulder, lower-back disc issues, post-stroke gait training and Parkinson's all respond well to home-based plans." },
      { type: "h2", text: "What it costs in Delhi NCR (2026)" },
      { type: "p", text: "Expect ₹890–₹1,500 per session depending on specialisation. Sports physio and neuro physio sit at the upper end. Most Ayushman Bharat, CGHS and corporate TPAs reimburse home visits with a doctor-prepared care plan — ask your dispatch team to confirm before booking." },
      { type: "h2", text: "What to expect on the first visit" },
      { type: "ul", items: [
        "30-minute movement assessment and goal-setting",
        "Hands-on manual therapy and dry needling if indicated",
        "A printed home-exercise plan with photos",
        "Clinical notes shared with your GP or surgeon by email",
      ]},
      { type: "h2", text: "Red flags — go to a clinic instead" },
      { type: "p", text: "Severe unexplained weight loss, night pain that wakes you, neurological symptoms below a spinal level, or post-op fever above 38.5°C all warrant in-person medical review first." },
    ],
  },
  {
    slug: "elder-care-dementia-home-delhi",
    title: "Dementia Care at Home: A Family's Guide for Delhi & Gurgaon",
    excerpt:
      "Practical routines, safety-proofing the house, managing sundowning, and how to choose a trained dementia caregiver in the NCR.",
    category: "Elder Care",
    author: "Dr. Rakesh Khanna, Geriatrician",
    date: "2026-03-28",
    readMinutes: 11,
    image: u("1573497019940-1c28c88b4f3e"),
    keywords:
      "dementia care at home delhi, alzheimer caregiver gurgaon, elder care noida, sundowning management india, ARDSI trained caregiver",
    body: [
      { type: "p", text: "India is expected to have over 14 million people living with dementia by 2050. For most families in Delhi NCR, the realistic care plan is at home — supported by a trained caregiver, the family, and a structured routine." },
      { type: "h2", text: "Why home is usually the right setting" },
      { type: "p", text: "Familiar surroundings reduce agitation. Photos on the walls, the same chair, the same chai cup at 4pm — these cues stabilise memory and lower distress more than any medication." },
      { type: "h2", text: "Daily routine that works" },
      { type: "ul", items: [
        "Wake, hygiene and breakfast at the same time every day",
        "Morning walk in sunlight to regulate the sleep cycle",
        "Memory-stimulating activity (puzzles, photo albums, music)",
        "Quiet, low-stimulus afternoon to prevent sundowning",
        "Same caregiver wherever possible — continuity matters more than skill",
      ]},
      { type: "h2", text: "Choosing a dementia caregiver in NCR" },
      { type: "p", text: "Look for ARDSI (Alzheimer's and Related Disorders Society of India) training, validation-therapy familiarity, and the willingness to commit to at least a 3-month engagement. Rotating caregivers worsen dementia symptoms." },
    ],
  },
  {
    slug: "post-surgery-recovery-checklist",
    title: "Post-Surgery Recovery at Home: The 14-Day Checklist",
    excerpt:
      "From hospital discharge to confident independence — a day-by-day plan covering wound care, medication, physiotherapy and nutrition.",
    category: "Recovery",
    author: "Sister Priya Nair, RN",
    date: "2026-03-10",
    readMinutes: 7,
    image: u("1581595220892-b0739db3ba8c"),
    keywords:
      "post surgery care at home delhi, discharge planning india, wound care noida, recovery checklist gurgaon, home nurse after surgery",
    body: [
      { type: "p", text: "The first 14 days after surgery determine 80% of your long-term outcome. A structured handover from hospital to home — with a trained attendant, the right equipment, and a clear medication schedule — dramatically lowers readmission risk." },
      { type: "h2", text: "Days 1–3: Stabilise" },
      { type: "ul", items: [
        "Confirm wound dressing schedule with discharge summary",
        "Set 2-hourly position changes if bedbound",
        "Track pain on a 0–10 scale every 4 hours",
        "Start gentle ankle pumps to prevent DVT",
      ]},
      { type: "h2", text: "Days 4–7: Mobilise" },
      { type: "p", text: "Bring in a home physiotherapist for graded mobilisation. Aim for 3 short walks a day. Keep a hydration log — most readmissions in this window are from dehydration, not surgical complication." },
      { type: "h2", text: "Days 8–14: Build independence" },
      { type: "p", text: "Shift to self-administered medication with caregiver supervision. Practice stairs, showering and dressing. Book a tele-follow-up with your surgeon before day 14." },
    ],
  },
  {
    slug: "diabetes-diet-plan-india",
    title: "An Indian Diet Plan for Type 2 Diabetes That Actually Works",
    excerpt:
      "A realistic 7-day Indian meal plan from an Accredited Practising Dietitian — roti portions, dal swaps, and how to handle parties and festivals.",
    category: "Nutrition",
    author: "Neha Kapoor, APD",
    date: "2026-02-22",
    readMinutes: 8,
    image: u("1505576399279-565b52d4ac71"),
    keywords:
      "indian diabetic diet plan, type 2 diabetes food india, dietitian delhi diabetes, sugar control diet noida, hba1c diet plan",
    body: [
      { type: "p", text: "Type 2 diabetes affects roughly 1 in 4 urban Indians over 45. The good news: it is one of the most diet-responsive chronic conditions in medicine. A well-built Indian plate can cut HbA1c by 1–2 points in three months." },
      { type: "h2", text: "The Indian diabetic plate" },
      { type: "ul", items: [
        "½ plate non-starchy sabzi (palak, bhindi, lauki, capsicum)",
        "¼ plate protein (dal, paneer, eggs, chicken, fish)",
        "¼ plate low-GI carb (1 roti, or ½ katori brown rice, or millet)",
        "1 katori curd or buttermilk — gut-friendly and lowers post-meal sugar",
      ]},
      { type: "h2", text: "Foods to swap, not eliminate" },
      { type: "p", text: "White rice → hand-pounded or millet rice. Maida roti → besan or jowar roti. Sugar in chai → small amount of jaggery (still glycaemic but mineral-richer). Sweets are not banned — they are budgeted." },
      { type: "h2", text: "What about fasting and festivals?" },
      { type: "p", text: "Karva Chauth, Navratri and Ramadan all need a tailored plan. Work with a dietitian a week ahead — pre-fast hydration and a strategic sehri/sargi make all the difference." },
    ],
  },
  {
    slug: "hiring-patient-attendant-hospital",
    title: "Hiring a Patient Attendant for a Hospital Stay: What Families Should Know",
    excerpt:
      "Shift lengths, what attendants actually do (and don't), insurance reimbursement, and questions to ask before you confirm a booking.",
    category: "Patient Care",
    author: "Mera Mate Editorial",
    date: "2026-02-05",
    readMinutes: 6,
    image: u("1631815587646-b85a1bb027e1"),
    keywords:
      "patient attendant hospital delhi, bedside attendant noida, 24 hour attendant gurgaon, hospital attendant cost india, hire attendant max apollo fortis",
    body: [
      { type: "p", text: "Indian hospitals — public and private — expect families to provide bedside support. For long admissions and post-op recovery, a trained patient attendant is the difference between a smooth stay and a chaotic one." },
      { type: "h2", text: "What an attendant actually does" },
      { type: "ul", items: [
        "Toileting, bathing and feeding assistance",
        "Position changes and pressure-area care",
        "Acting as the nurse-call advocate when families are away",
        "Documenting intake, output and pain scores for the medical team",
      ]},
      { type: "h2", text: "Shift lengths in NCR hospitals" },
      { type: "p", text: "Most attendants work 8, 12 or 24-hour shifts. 12-hour shifts are the sweet spot for alertness; 24-hour shifts are economical but require a fresh attendant by hour 18 for safe care." },
      { type: "h2", text: "Questions to ask before booking" },
      { type: "ul", items: [
        "Is the attendant manual-handling certified?",
        "Who is the backup if my attendant calls in sick?",
        "Is professional indemnity insurance included?",
        "Will I get OTP-verified shift start and end notifications?",
      ]},
    ],
  },
  {
    slug: "sports-nutrition-indian-athletes",
    title: "Sports Nutrition for Indian Athletes: Beyond Protein Shakes",
    excerpt:
      "Periodised fuelling for cricket, badminton, running and CrossFit — what to eat before, during and after, built around real Indian food.",
    category: "Nutrition",
    author: "Arjun Bhatia, Sports Nutritionist",
    date: "2026-01-18",
    readMinutes: 7,
    image: u("1490645935967-10de6ba17061"),
    keywords:
      "sports nutrition india, cricket diet plan, marathon training nutrition delhi, crossfit diet noida, performance nutrition gurgaon",
    body: [
      { type: "p", text: "Indian athletes — weekend cricketers, club runners, CrossFit regulars — are massively over-supplemented and under-fuelled. The fix is not another scoop of whey; it is properly timed real food." },
      { type: "h2", text: "Pre-training (2–3 hours out)" },
      { type: "p", text: "Aim for 1 g/kg carbs with moderate protein. Idli-sambar, poha with peanuts, or 2 chapatis with dal and curd all do the job better than any pre-workout powder." },
      { type: "h2", text: "During (sessions over 75 minutes)" },
      { type: "p", text: "30–60 g carbs per hour. Banana, dates, or a homemade nimbu-pani with a pinch of salt and 4 tsp sugar covers 90% of training needs." },
      { type: "h2", text: "Post-training (within 60 min)" },
      { type: "p", text: "3:1 carb-to-protein ratio. Chocolate milk is the cheapest and best-studied recovery drink on earth. Otherwise: rajma chawal, paneer paratha with curd, or chicken biryani — yes, really." },
    ],
  },
];

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
