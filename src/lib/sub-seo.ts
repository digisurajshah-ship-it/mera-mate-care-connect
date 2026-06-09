// Per-subcategory SEO content: long-form overview, who-it's-for,
// benefits, FAQs and keyword set. Renders on /services/:service/:sub.

export type SubSEO = {
  keywords: string;
  overview: string[];        // 2-3 paragraphs
  whoFor: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

const COMMON_FAQ_INSURANCE = {
  q: "Is this service covered by Ayushman Bharat, CGHS or insurance?",
  a: "Yes. Mera Mate is empanelled with Ayushman Bharat PM-JAY, CGHS, ECHS and most major TPAs (Star Health, HDFC ERGO, ICICI Lombard, Niva Bupa). Cashless availability depends on your city and policy — share your card at booking and our team confirms eligibility within minutes. GST-compliant invoices are issued for reimbursement.",
};

const COMMON_FAQ_VERIFICATION = {
  q: "How are Mera Mate professionals verified?",
  a: "Every professional clears Aadhaar verification, address and reference checks, a police-record check, qualification audit, and an in-person interview before joining. Clinicians are cross-checked against the relevant State Medical or Paramedical Council monthly. We re-verify credentials every 12 months.",
};

const COMMON_FAQ_CANCEL = {
  q: "What is your cancellation policy?",
  a: "Free cancellation up to 2 hours before any scheduled visit. Inside 2 hours a small ₹150 admin fee applies. Genuine medical emergencies are always free to cancel — just message dispatch.",
};

export const SUB_SEO: Record<string, SubSEO> = {
  // ───── PHYSIOTHERAPY ─────
  "physiotherapy/sports-injury": {
    keywords:
      "sports injury physiotherapy India, ACL rehab home, hamstring strain physio, rotator cuff injury treatment, cricket injury rehab, dry needling Delhi, return to sport physio Noida Greater Noida Gurgaon",
    overview: [
      "Sports injuries demand specialist physiotherapy that goes beyond pain relief — they need a structured return-to-play roadmap. Mera Mate dispatches council-registered sports physiotherapists to your home, society gym or local ground across Delhi, Noida, Greater Noida and Gurgaon. Average arrival is 12 minutes for on-demand bookings.",
      "We treat amateur and professional athletes recovering from ACL and MCL tears, hamstring and groin strains, rotator-cuff injuries, tennis and golfer's elbow, plantar fasciitis, shin splints, and concussion. Every plan combines hands-on manual therapy, dry needling where indicated, progressive loading and sport-specific drills so you return stronger and less injury-prone.",
      "Cricket, badminton, football, marathon running, CrossFit and Hyrox athletes are a big part of our caseload. Our physios coordinate with your coach or trainer, share session notes after every visit, and build a phased return-to-sport plan with measurable milestones — not a vague 'rest for 2 weeks'.",
    ],
    whoFor: [
      { title: "Weekend warriors", body: "Sunday cricketers, runners and gym-goers nursing a strain who can't wait a week for a clinic appointment." },
      { title: "Academy athletes", body: "School and college-level cricketers, footballers, swimmers needing managed return-to-play timelines." },
      { title: "Endurance runners", body: "Marathon and ultra runners managing IT-band syndrome, plantar fasciitis, runner's knee or shin splints." },
      { title: "Strength & CrossFit athletes", body: "Lifters with shoulder impingement, lower-back niggles, hip mobility issues or post-WOD chronic strain." },
    ],
    benefits: [
      { title: "Dry needling & manual therapy", body: "Trigger-point release, myofascial work and IMS dry needling delivered in the comfort of your home." },
      { title: "Return-to-sport milestones", body: "Phased loading plan with strength, power and sport-specific drill benchmarks before clearance." },
      { title: "Strapping & taping included", body: "Kinesio and rigid sports tape applied each session, with technique you can repeat for match day." },
      { title: "Concussion management", body: "VOMS screening, gradual exertion protocol and physician liaison for safe return after head injury." },
    ],
    faqs: [
      { q: "How soon after a sports injury should I book physio?", a: "Within 48–72 hours for acute injuries. Early PEACE & LOVE management (Protect, Elevate, Avoid anti-inflammatories, Compress, Educate, Load, Optimism, Vascularisation, Exercise) significantly speeds recovery. For chronic niggles, book any time — the sooner you start, the faster you progress." },
      { q: "Will the physio come to my apartment gym or society ground?", a: "Yes. Our sports physios regularly conduct sessions in society gyms, parks, badminton and cricket grounds. Just mention the location in booking notes. They bring portable equipment — mats, bands, dry-needling kit." },
      { q: "Do you offer concussion testing?", a: "Yes. Our sports physios are trained in VOMS (Vestibular/Ocular Motor Screening) and the SCAT5 return-to-play protocol. For complex cases we coordinate with a sports physician." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "physiotherapy/post-surgery-rehab": {
    keywords:
      "post surgery physiotherapy India, knee replacement rehab home, hip replacement physio, ACL post op rehab, spine surgery rehabilitation, shoulder reconstruction physio Delhi Noida Gurgaon",
    overview: [
      "Post-surgical rehabilitation is one of the strongest predictors of long-term outcome. Mera Mate connects you with senior physiotherapists who specialise in orthopaedic post-op care — knee and hip replacements, ACL/PCL reconstruction, spinal fusion, rotator-cuff repair and fracture rehabilitation — delivered at home so you don't risk a fall travelling to a clinic.",
      "Every plan is built around your surgeon's specific protocol. We request your discharge summary at booking, communicate directly with your treating team where helpful, and structure phased loading so tissue healing, scar management and functional restoration happen safely. Most patients see meaningful gains within the first 2 weeks.",
      "Sessions cover wound and scar assessment, swelling management, range-of-motion work, neuromuscular activation, progressive strengthening and gait re-education. We also coach family members on safe transfers, walker use, and household modifications to prevent setbacks.",
    ],
    whoFor: [
      { title: "Joint replacement patients", body: "Recovering from total knee, hip or shoulder replacement and needing structured progressive rehab." },
      { title: "ACL & ligament reconstruction", body: "9-month return-to-sport rehabilitation following ACL, PCL, MCL or multi-ligament knee surgery." },
      { title: "Spine surgery recovery", body: "Post laminectomy, discectomy or spinal fusion — focused on core re-activation and safe loading." },
      { title: "Fracture & trauma rehab", body: "Post-cast or post-fixation rehabilitation for upper and lower-limb fractures." },
    ],
    benefits: [
      { title: "Surgeon-aligned protocols", body: "We follow your specific surgeon's timeline — no generic templates, no risky progressions." },
      { title: "Wound & scar management", body: "Silicone gel guidance, scar mobilisation and infection-watch every visit." },
      { title: "Walker & gait training", body: "Safe transfer, walker, crutch and stair technique coached for you and your family." },
      { title: "Home-safety audit", body: "Fall-risk audit of bathrooms, bedside and stairs — included in your first visit at no charge." },
    ],
    faqs: [
      { q: "How soon after surgery can rehab start?", a: "For most orthopaedic procedures, gentle in-bed rehab starts within 24–48 hours of discharge. We follow your surgeon's protocol exactly — earlier loading for some procedures (knee replacement) and longer protection phases for others (rotator cuff)." },
      { q: "Will the same physio see me throughout my recovery?", a: "Yes — continuity is the default for post-surgical cases. Your primary physio works through the entire 6–12 week program, with one trained backup on standby for unavoidable absences." },
      { q: "Do you bring equipment like CPM machines or TENS units?", a: "Our physios carry mobile electrotherapy (TENS, IFT, US), resistance bands, balance pads and goniometers. For specialised equipment like CPM machines we can arrange rental delivery within 24 hours." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "physiotherapy/neurological": {
    keywords:
      "neurological physiotherapy India, stroke rehabilitation home, Parkinson's physio, spinal cord injury rehab, multiple sclerosis physiotherapy, paediatric cerebral palsy therapy, neuro rehab Delhi Noida Gurgaon",
    overview: [
      "Neurological physiotherapy is a specialised field requiring deep training in motor control, neuroplasticity and condition-specific recovery patterns. Mera Mate's neuro-physios hold MPT (Neurology) or equivalent, with documented experience in stroke, Parkinson's, multiple sclerosis, spinal-cord injury and traumatic brain injury.",
      "We deliver intensive, evidence-based programs at home — where motivation is higher, family can participate, and you avoid the exhaustion of transport. Approaches include Bobath/NDT, motor relearning, task-specific training, mirror therapy, gait re-education with body-weight support, and functional electrical stimulation for selected cases.",
      "Family training is built in. Stroke and SCI recovery depends as much on what happens between sessions as during them — so we coach family members on safe handling, positioning, and home-exercise supervision. Progress is tracked using validated scales (Berg Balance, Fugl-Meyer, UPDRS) and shared with your neurologist.",
    ],
    whoFor: [
      { title: "Stroke survivors", body: "Acute, sub-acute or chronic stroke at any stage of recovery — including upper-limb, gait and aphasia-supportive work." },
      { title: "Parkinson's patients", body: "LSVT-BIG concept exercises, gait freezing strategies, posture and balance training across PD stages." },
      { title: "Spinal-cord injury", body: "Complete and incomplete SCI — transfer training, wheelchair skills, standing programs and respiratory work." },
      { title: "Paediatric neurology", body: "Cerebral palsy, developmental delay, post-encephalitis recovery — play-based, family-integrated therapy." },
    ],
    benefits: [
      { title: "Bobath / NDT trained", body: "Senior neuro-physios with formal Bobath, NDT or motor-relearning concept training." },
      { title: "Validated outcome tracking", body: "Berg Balance, Fugl-Meyer, UPDRS and Modified Ashworth scored at every milestone." },
      { title: "Caregiver coaching included", body: "Family members trained on safe handling, transfers and home exercises — every visit." },
      { title: "Multidisciplinary coordination", body: "Direct liaison with your neurologist, OT and speech therapist for joined-up care." },
    ],
    faqs: [
      { q: "How long does neurological recovery typically take?", a: "Neuro recovery is non-linear and individual. The most rapid gains usually happen in the first 3–6 months, but meaningful improvement continues for years with the right intensity. We set 30-day micro-goals and review progress with your neurologist quarterly." },
      { q: "Can you treat children with cerebral palsy?", a: "Yes. Our paediatric neuro-physios work with children from infancy through teen years using play-based, family-integrated approaches including NDT, sensory integration and selective strengthening." },
      { q: "Do you offer body-weight-supported gait training at home?", a: "For most home settings we use overhead suspension harness systems brought to the home for selected stroke and SCI cases. For more complex setups we can coordinate clinic-based sessions." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  // ───── DIETITIAN ─────
  "dietitian/clinical-diet": {
    keywords:
      "clinical dietitian India, diabetes diet plan, renal diet CKD India, cardiac diet, IBS diet, oncology nutrition, gestational diabetes diet, IDA registered dietitian Delhi Noida Gurgaon",
    overview: [
      "Medical Nutrition Therapy (MNT) is evidence-based clinical care, not generic advice. Mera Mate's IDA-registered dietitians design therapeutic diets for Type 1 and Type 2 diabetes, CKD and renal conditions, cardiac patients, fatty liver, IBS and IBD, coeliac disease, oncology recovery, and gestational diabetes — coordinated with your treating physician.",
      "Plans are built around your kitchen and region — North Indian, South Indian, Bengali, Gujarati, Jain, vegetarian or non-vegetarian. We translate clinical targets into actual meals: portions, swaps, timing, family compatibility and a printable grocery list. Sessions begin with a 60-minute home or video consult and a deep dive into recent labs.",
      "Follow-up is the difference between a plan that works and one that gathers dust. Weekly WhatsApp coaching, photo food logs, fortnightly plan refreshes and quarterly lab re-interpretation are all included in our 3-month therapeutic program.",
    ],
    whoFor: [
      { title: "Newly diagnosed diabetics", body: "Type 1 or Type 2 diabetics needing carb-counting, glycaemic-index education and insulin-meal pairing." },
      { title: "CKD & renal patients", body: "Pre-dialysis and dialysis patients managing protein, potassium, phosphorus and sodium with Indian foods." },
      { title: "Cardiac & lipid patients", body: "Post-MI, post-stent, hyperlipidaemia and hypertension — DASH and Mediterranean-Indian hybrid approaches." },
      { title: "GI & oncology patients", body: "IBS, IBD, coeliac, post-bariatric and oncology nutrition during and after treatment." },
    ],
    benefits: [
      { title: "Region-specific meal plans", body: "North Indian, South Indian, Bengali, Gujarati, Jain — your plan, your kitchen, your family table." },
      { title: "Lab interpretation included", body: "HbA1c, lipid panel, KFT, LFT reviewed and used to drive plan changes at every fortnight." },
      { title: "Physician coordination", body: "Direct liaison with your endocrinologist, nephrologist or cardiologist when needed." },
      { title: "No supplement sales", body: "Brand-neutral, evidence-only advice — we'll never push a product to make commission." },
    ],
    faqs: [
      { q: "I'm a vegetarian diabetic — can you build a plan that works?", a: "Absolutely. Most of our diabetic caseload is vegetarian. We focus on protein-rich pulses, dairy, paneer, soy and nuts, with careful carb sequencing (vegetable-first), portion control and glycaemic-index education. Sustainable plans without bland 'diet food'." },
      { q: "Will I have to give up rice or roti?", a: "No. Rice and roti are part of most Indian therapeutic plans — the focus is on quantity, type (brown rice, millet rotis, hand-pounded rice), pairing and timing. Sustainable change beats deprivation every time." },
      { q: "Can you coordinate with my doctor?", a: "Yes. With your consent, we share clinical letters and progress reports with your endocrinologist, nephrologist or cardiologist after every milestone review." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "dietitian/weight-management": {
    keywords:
      "weight loss dietitian India, PCOS diet plan, insulin resistance diet, sustainable weight loss India, post bariatric dietitian, GLP-1 nutrition support, Indian weight loss plan Delhi Noida Gurgaon",
    overview: [
      "Sustainable weight management is not about willpower or fad diets — it's about metabolic understanding, habit redesign and the right plan for your body. Mera Mate's clinical dietitians combine evidence-based nutrition with behavioural coaching for adults managing obesity, PCOS, pre-diabetes, metabolic syndrome and post-bariatric recovery.",
      "We start with a comprehensive intake: medical history, body composition, recent labs (fasting insulin, HbA1c, thyroid, lipid panel), eating patterns and lifestyle. From there we build a phased plan with realistic calorie and macro targets, region-specific meals, habit-stacking strategies and weekly accountability.",
      "For patients on GLP-1 medications (semaglutide, tirzepatide) we provide structured nutritional support to manage side effects, preserve lean mass and build sustainable eating habits beyond the medication phase. Family-meal compatibility is a priority — no separate 'diet food' that isolates you at the dinner table.",
    ],
    whoFor: [
      { title: "PCOS & PCOD", body: "Insulin-resistant women managing weight, cycles, cravings and androgens through targeted nutrition." },
      { title: "Pre-diabetes & metabolic syndrome", body: "Adults with elevated fasting glucose, HbA1c 5.7–6.4%, or central obesity reversing course." },
      { title: "Post-bariatric patients", body: "Structured post-surgery nutrition through liquid, soft and solid phases — protein, hydration and vitamin focus." },
      { title: "GLP-1 medication users", body: "Patients on semaglutide or tirzepatide needing nutritional support and lean-mass preservation." },
    ],
    benefits: [
      { title: "Body-composition tracking", body: "Skin-fold, circumference and bio-impedance tracking — beyond just the scale." },
      { title: "Habit-stacking coaching", body: "Behaviour-design approach so changes stick beyond the 12-week program." },
      { title: "Family-meal compatibility", body: "Your plan works with the family table — no separate cooking marathons." },
      { title: "GLP-1 medication support", body: "Side-effect management, protein protection and post-medication transition plans." },
    ],
    faqs: [
      { q: "How much weight can I realistically lose?", a: "Healthy, sustainable loss is 0.5–1% of body weight per week. So a 90 kg adult might lose 4–6 kg per month initially, slowing as you approach a healthier set point. We focus on body composition (losing fat, preserving muscle), not just the scale." },
      { q: "Do you build PCOS-specific plans?", a: "Yes — PCOS is one of our largest caseloads. Plans are built around insulin sensitivity, glycaemic load, anti-inflammatory foods, and supportive cycle and androgen management. Coordinated with your gynaecologist or endocrinologist where helpful." },
      { q: "I'm on semaglutide — can you help?", a: "Yes. We design GLP-1-specific nutrition plans focusing on protein intake (lean-mass preservation), nausea management, hydration and slow eating practice. We also build a transition plan for when you eventually taper the medication." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  // ───── NUTRITIONIST ─────
  "nutritionist/sports-nutrition": {
    keywords:
      "sports nutritionist India, cricket nutritionist, marathon nutrition plan, gym nutrition Delhi Noida Gurgaon, endurance nutrition, strength training diet, hydration plan, performance nutrition India",
    overview: [
      "Sports nutrition is the difference between training hard and improving. Mera Mate's sports nutritionists work with cricketers, runners, footballers, swimmers, CrossFit and Hyrox athletes — from weekend warriors to academy and state-level performers — to build periodised nutrition plans matched to your training calendar.",
      "Plans cover macro periodisation around training load, pre-/intra-/post-session fuelling, race-day or match-day nutrition, recovery and sleep nutrition, hydration with electrolyte strategy, and body-composition cuts that protect performance. Every plan is built around Indian foods — no Western protein-shake templates.",
      "Supplement guidance is rigorously brand-neutral. We'll tell you what's worth taking (creatine, whey, electrolytes for endurance), what's overpriced marketing, and what's potentially banned-substance contaminated. Athletes competing in tested sport get an extra layer of safe-supplement vetting.",
    ],
    whoFor: [
      { title: "Endurance athletes", body: "Runners, cyclists, triathletes building marathon, century-ride or ultra fuelling and recovery plans." },
      { title: "Strength athletes", body: "Powerlifters, bodybuilders and CrossFitters periodising for hypertrophy, strength or competition cuts." },
      { title: "Team-sport athletes", body: "Cricket, football, basketball, hockey — match-day fuelling, in-season recovery, off-season composition." },
      { title: "Tested athletes", body: "Competitors in tested sport needing safe-supplement vetting against WADA prohibited lists." },
    ],
    benefits: [
      { title: "Periodised macro plans", body: "Carb and protein targets tuned to training phases — high-volume, taper, competition, recovery." },
      { title: "Race / match-day fuelling", body: "Hour-by-hour pre, intra and post fuelling plan tested in training before event day." },
      { title: "Hydration & electrolytes", body: "Sweat-rate calculation and personalised electrolyte mix — critical in Indian heat." },
      { title: "Safe-supplement vetting", body: "Brand-neutral, banned-substance-screened supplement recommendations — never product sales." },
    ],
    faqs: [
      { q: "Do I really need supplements as an amateur athlete?", a: "Usually no, but a few have strong evidence: creatine monohydrate for strength/power, whey protein if you can't hit protein targets through food, and electrolytes for sessions over 60 minutes in heat. We'll tell you exactly what you need — and what you don't." },
      { q: "Can you build vegetarian or vegan athlete plans?", a: "Yes. Most of our Indian athlete clients are vegetarian. We focus on dairy, paneer, soy, pulses, nuts and seeds for protein, combined with creatine and possibly a vegan B12. Performance equivalence is absolutely achievable." },
      { q: "How quickly will I see performance gains?", a: "Within 2–4 weeks for most athletes — better energy in sessions, faster recovery, fewer mid-training crashes. Body composition changes take 8–12 weeks. Race-time improvements depend on training, but nutrition is often the limiting factor." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "nutritionist/pediatric-nutrition": {
    keywords:
      "paediatric nutritionist India, fussy eater plan, child weight gain India, kids nutrition Delhi Noida Gurgaon, school lunchbox plan, food allergy child, teen nutrition India, growth chart concern",
    overview: [
      "Paediatric nutrition is its own field — children are not small adults. Mera Mate's paediatric nutritionists work with families from weaning through teen years on fussy eating, growth concerns, food allergies and intolerances, school-lunchbox planning, and adolescent performance and body-image nutrition.",
      "We start with a detailed intake covering growth-chart percentiles, current eating patterns, family meal structure, parental concerns and any medical context. From there we build practical, judgement-free plans that work in real Indian households — without daily battles at the dinner table.",
      "For allergies and intolerances we coordinate with your paediatrician or paediatric allergist. For growth concerns we work through both nutrition and the broader family-feeding dynamics that often matter more than the food itself. Teen plans include body-image-safe, performance-focused guidance.",
    ],
    whoFor: [
      { title: "Fussy eaters (1–8 years)", body: "Children with limited food repertoire, mealtime battles or sensory-related food refusal." },
      { title: "Growth-chart concerns", body: "Children plotting below or above expected weight or height percentiles for their age." },
      { title: "Allergies & intolerances", body: "Children with cow's milk protein allergy, lactose intolerance, egg allergy, gluten sensitivity." },
      { title: "Teen nutrition", body: "Adolescents managing puberty growth, sport performance, vegetarianism or early body-image concerns." },
    ],
    benefits: [
      { title: "Judgement-free coaching", body: "We coach the family-feeding dynamic, not just the food — sustainable change without battles." },
      { title: "School-lunchbox planner", body: "Weekly lunchbox plans your child will actually eat — balanced and Indian-school-friendly." },
      { title: "Allergy-safe meal planning", body: "Detailed, safe meal plans for CMPA, lactose, egg, gluten and multi-allergen children." },
      { title: "Paediatrician coordination", body: "Direct liaison with your child's paediatrician for medical context and shared care." },
    ],
    faqs: [
      { q: "My child only eats 5 foods — can you really help?", a: "Yes. Fussy eating is our most common consult. We use a stepped 'food chaining' approach, sensory exposure, and family-meal restructuring — never force-feeding. Most families see meaningful repertoire expansion within 8–12 weeks." },
      { q: "Is my child underweight?", a: "Plotting your child on the WHO/IAP growth chart is the first step. Many parents worry needlessly because their child is small relative to peers — what matters is consistent growth along their own percentile. Our first consult includes a full growth-chart review and reassurance where appropriate." },
      { q: "Can you handle multiple allergies?", a: "Yes. We routinely build meal plans for children with two or three concurrent allergies (CMPA + egg + nuts, for example). Plans cover hidden sources, label reading, restaurant strategies and school communication." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  // ───── CAREGIVER ─────
  "caregiver/home-care": {
    keywords:
      "home caregiver India, hourly caregiver Delhi Noida Gurgaon, female caregiver, male caregiver, caregiver for elderly parents, post hospital home care, NRI parent care, background verified caregiver India",
    overview: [
      "Home caregivers are the trained, background-verified presence your loved one needs when family can't be there. Mera Mate caregivers are screened with Aadhaar verification, address checks, police-record clearance, reference verification and an in-person interview before joining — and re-verified every 12 months.",
      "We cover the full spectrum of daily living: bathing, grooming, toileting, dressing, transfer support, medication reminders, meal preparation, light domestic help, companionship and basic vitals (BP, blood sugar). For specialised needs like dementia or post-stroke care, request our trained specialist tier.",
      "Hourly visits (minimum 4 hours), 12-hour day or night shifts, weekly cover and full 24/7 live-in plans are all available with the same primary caregiver and a trained backup so continuity is built in. NRI families get weekly written reports, a dedicated WhatsApp group with the care team and a monthly video review with the care lead.",
    ],
    whoFor: [
      { title: "Elderly parents", body: "Seniors needing help with daily living — bathing, dressing, mobility, companionship — at home." },
      { title: "Post-hospitalisation patients", body: "Recovering from surgery, cardiac events or major illness needing structured support at home." },
      { title: "NRI families", body: "Children living abroad arranging dependable, transparent care for parents in India." },
      { title: "Respite for family carers", body: "Spouses or adult children currently caring full-time who need rest, work hours or a holiday break." },
    ],
    benefits: [
      { title: "Same caregiver continuity", body: "Primary caregiver + one trained backup — the same familiar face shift after shift." },
      { title: "WhatsApp daily updates", body: "Photo and text updates to the family group through every shift — especially valued by NRI families." },
      { title: "30-minute backup guarantee", body: "If your caregiver is delayed or unwell, a verified backup is dispatched within 30 minutes at no charge." },
      { title: "Senior nurse supervision", body: "Care plan reviewed every 30 days by our senior nursing lead — escalation pathway always open." },
    ],
    faqs: [
      { q: "Can I request a female or male caregiver?", a: "Yes. Gender preference, language preference (Hindi, English, Marathi, Tamil, Telugu, Kannada, Bengali and more), and any cultural or dietary considerations are matched at booking. We never compromise on dignity." },
      { q: "What's the minimum booking duration?", a: "4 hours for hourly visits. 12-hour shifts for day or night cover. Weekly and monthly plans available with same-caregiver continuity and a better per-hour rate. No long-term contract is required for any tier." },
      { q: "How do you handle medication?", a: "Caregivers provide medication reminders and assist with administration of prescribed medication only. They do not prescribe, modify or inject. For injections, dressings or clinical procedures, our nursing tier is available." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "caregiver/post-hospitalisation": {
    keywords:
      "post hospital care India, post discharge caregiver, post surgery home care, post stroke recovery home, post cardiac event care, 7 day recovery plan caregiver Delhi Noida Gurgaon",
    overview: [
      "The 14 days after hospital discharge are the highest-risk window for readmission. Mera Mate's post-hospitalisation caregivers bridge the gap from hospital to home with structured 7- and 14-day recovery programs — coordinated with your discharge summary, treating team and family.",
      "Care includes discharge-summary review, medication management and reminders, wound observation and reporting, vital-sign tracking, mobility support, transfer assistance, allied-health appointment transport, and family handover updates. Our care lead supervises the first shift and builds the recovery plan with you.",
      "For post-surgical patients (knee replacement, cardiac, abdominal), post-stroke discharge, and oncology patients returning home after a treatment cycle, we coordinate seamlessly with our nursing tier for any clinical procedures (injections, IV, dressings, catheter care) that go beyond a caregiver's scope.",
    ],
    whoFor: [
      { title: "Post-surgical patients", body: "Returning home after knee replacement, hip surgery, abdominal procedures or major orthopaedic work." },
      { title: "Cardiac event recovery", body: "Post-MI, post-stent or post-CABG patients in their critical first 14 days at home." },
      { title: "Post-stroke discharge", body: "Patients returning home after acute stroke admission needing mobility and medication support." },
      { title: "Oncology between cycles", body: "Cancer patients managing fatigue, side effects and nutrition between chemo or radiotherapy cycles." },
    ],
    benefits: [
      { title: "Discharge summary review", body: "Care lead reads and codifies your discharge summary into a clear daily care plan." },
      { title: "Wound & vitals tracking", body: "Daily observation, written logs and rapid escalation to your treating team if anything changes." },
      { title: "Medication management", body: "Pill organiser setup, reminders, dose tracking — coordinated with your prescribing doctor." },
      { title: "Nursing escalation pathway", body: "Seamless escalation to our nursing tier for injections, dressings, IV or catheter care when needed." },
    ],
    faqs: [
      { q: "How quickly can a caregiver start after discharge?", a: "Within 4 hours of booking across Delhi NCR — often the same day as discharge. For planned admissions we recommend booking 48 hours ahead so the caregiver is at the home when you arrive." },
      { q: "Can the caregiver come with us from hospital?", a: "Yes. For complex discharges we can arrange the caregiver to meet you at the hospital, accompany you home (you arrange transport), and complete the discharge handover with the nursing staff." },
      { q: "What happens if my condition worsens?", a: "Our caregivers track agreed warning signs (fever, wound discharge, breathlessness, BP changes) and escalate immediately to your treating team and our care lead. For acute emergencies they call 108 / 112 and notify family." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  // ───── PATIENT ATTENDANT ─────
  "patient-attendant/hospital-attendant": {
    keywords:
      "hospital attendant India, bedside attendant Apollo Fortis Max Manipal, ICU attendant, 24 hour hospital attendant, ward attendant Delhi Noida Greater Noida Gurgaon",
    overview: [
      "When a family member is admitted, you need trained bedside support — fast. Mera Mate dispatches hospital attendants to any hospital across Delhi NCR (Apollo, Fortis, Max, Manipal, Medanta, AIIMS, government hospitals, local nursing homes) typically within 2–4 hours of booking, or scheduled for planned admissions.",
      "Attendants provide non-clinical bedside support: patient mobility and positioning, hygiene and sponge baths, feeding assistance, fetching reports and medication, communicating with nursing staff, and giving the family a chance to rest. Clinical tasks (injections, IV, dressings) are handled by our nurses, available as a separate tier.",
      "Language matters at the bedside. Tell us your preference — Hindi, English, Marathi, Kannada, Tamil, Telugu, Bengali — and we'll match accordingly. 8-, 12- and 24-hour shifts are available, with two-attendant rotation for round-the-clock cover and a verified backup guaranteed within 30 minutes if needed.",
    ],
    whoFor: [
      { title: "ICU step-down wards", body: "Patients moved from ICU to general ward needing bedside presence and mobility support." },
      { title: "Post-operative recovery", body: "Patients in 2–7 day post-op stays needing pain-time positioning, walking and toileting help." },
      { title: "Elderly admissions", body: "Senior patients with cognitive impairment or fall risk needing constant bedside supervision." },
      { title: "Long admissions", body: "Oncology, complex orthopaedic or multi-week admissions where family rotation is exhausting." },
    ],
    benefits: [
      { title: "Any hospital, any city", body: "Apollo, Fortis, Max, Manipal, Medanta, AIIMS, government hospitals and local nursing homes." },
      { title: "Language matched", body: "Hindi, English, Marathi, Kannada, Tamil, Telugu, Bengali and more — matched at booking." },
      { title: "2–4 hour dispatch", body: "Same-day attendant at the bedside, typically within 2–4 hours of booking confirmation." },
      { title: "Verified backup guaranteed", body: "Mid-shift replacement dispatched within 30 minutes at no charge if your attendant is unwell." },
    ],
    faqs: [
      { q: "Can the attendant stay overnight in the hospital?", a: "Yes. 12-hour overnight shifts (typically 8 PM – 8 AM) are our most common booking. For continuous cover, we run two- or three-attendant rotations so the patient always has trained bedside presence." },
      { q: "Will the hospital allow them in?", a: "Yes. Our attendants carry photo ID, Mera Mate uniform and an authorisation letter you sign at booking. They are familiar with all major hospital networks and visitor protocols across Delhi NCR." },
      { q: "Can the attendant give injections or change dressings?", a: "No — those are clinical tasks reserved for our nursing tier. Attendants handle non-clinical bedside support: mobility, hygiene, feeding, fetching and communication with nursing staff." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "patient-attendant/24-7-attendant": {
    keywords:
      "24 hour attendant India, live in patient attendant, bedridden care India, palliative attendant home, quadriplegia care, late stage dementia attendant Delhi Noida Gurgaon",
    overview: [
      "Continuous 24/7 attendant cover at home requires more than just two people on alternate shifts — it needs structured handover, supervision, and a backup pipeline. Mera Mate's 24/7 attendant service runs two- or three-attendant rotations with written shift handover notes, OTP shift verification and a senior nurse care lead supervising the plan.",
      "We support bedbound patients, late-stage dementia, palliative at-home cases, quadriplegic and high-dependency patients, and any complex situation where the patient cannot be left alone. Family members receive a live GPS dashboard showing which attendant is on duty, plus WhatsApp updates through every shift.",
      "Equipment-aware: our attendants are trained on hospital beds, ripple mattresses, suction machines, oxygen concentrators, NG/PEG tube feeding (with nursing oversight), urinary catheters and condom catheters, and tracheostomy basic care. Clinical interventions remain with our nursing tier — coordinated by the same care lead.",
    ],
    whoFor: [
      { title: "Bedbound patients", body: "Patients who cannot transfer independently — needing positioning, hygiene, feeding and continuous presence." },
      { title: "Late-stage dementia", body: "Advanced dementia patients with wandering risk, agitation or 24-hour safety supervision needs." },
      { title: "Palliative care at home", body: "End-of-life patients receiving palliative care at home — coordinated with palliative physicians and family." },
      { title: "Quadriplegia & high-dependency", body: "Complex SCI, neuro-degenerative or post-trauma patients needing skilled high-dependency presence." },
    ],
    benefits: [
      { title: "Two- or three-attendant rotation", body: "Structured shift pattern with written handover notes — no gap in care, no overworked attendant." },
      { title: "OTP shift verification", body: "Every shift begins and ends with OTP confirmation in the family app — proof of attendance, every time." },
      { title: "Live GPS family dashboard", body: "See which attendant is on duty, location confirmation, and shift logs in real time." },
      { title: "Senior nurse supervision", body: "Care plan reviewed every 14 days; nursing escalation always one call away." },
    ],
    faqs: [
      { q: "How does the rotation work?", a: "For most 24/7 cases we run a two-attendant rotation (one day, one night, alternating week-on-week) or a three-attendant rotation for very long-term care. Every week includes guaranteed rest days for each attendant with backup cover." },
      { q: "What about leave or sickness?", a: "Our 24/7 contracts include built-in backup cover for unavoidable absence. If your primary attendant is unwell, a verified, briefed backup is dispatched typically within 30 minutes and handover is documented." },
      { q: "Can the attendant manage a hospital bed and oxygen?", a: "Yes. Our 24/7 attendants are trained on hospital beds, ripple mattresses, oxygen concentrators, suction, NG/PEG feeding (with nursing oversight) and basic catheter care. We can also arrange equipment rental." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  // ───── ELDER CARE ─────
  "elder-care/dementia-care": {
    keywords:
      "dementia care India, Alzheimer's care home India, ARDSI trained caregiver, sundowning management, Lewy body dementia care, vascular dementia, frontotemporal dementia caregiver Delhi Noida Gurgaon",
    overview: [
      "Dementia care is a specialised discipline, not generic elder care. Mera Mate's dementia caregivers are trained in evidence-based techniques — validation therapy, reminiscence work, sensory engagement, structured routines and de-escalation — to reduce agitation, support dignity and slow functional decline.",
      "Our program covers all major dementia subtypes: Alzheimer's, vascular dementia, Lewy body dementia and frontotemporal dementia. Each plan begins with a home safety audit (fall and wandering risk), a cognitive baseline assessment, a personalised routine designed around the person's history and preferences, and family education sessions.",
      "Sundowning, agitation and behavioural changes are managed using non-pharmacological strategies first. We coordinate with your treating geriatrician or neurologist on medication, and provide structured respite cover so primary family carers can rest without guilt — because exhausted carers cannot give good care.",
    ],
    whoFor: [
      { title: "Early-stage dementia", body: "Recently diagnosed patients needing routine support, memory aids and family education." },
      { title: "Moderate-stage dementia", body: "Patients with significant functional decline needing daily caregiver presence and behavioural support." },
      { title: "Late-stage dementia", body: "Advanced patients needing 24/7 cover, comfort positioning and dignified end-of-life support." },
      { title: "Family carers", body: "Spouses or adult children managing care full-time who need respite, training and emotional support." },
    ],
    benefits: [
      { title: "ARDSI-aligned training", body: "Caregivers trained in techniques recognised by the Alzheimer's and Related Disorders Society of India." },
      { title: "Validation & reminiscence", body: "Evidence-based therapies reducing agitation and supporting identity and dignity." },
      { title: "Sundowning management", body: "Structured evening routines, light and environment management to reduce late-day confusion." },
      { title: "Safe-home audit included", body: "Fall, wandering and kitchen-safety audit completed in your first visit — modifications recommended." },
    ],
    faqs: [
      { q: "My parent doesn't recognise me anymore. Will they accept a stranger caregiver?", a: "Acceptance is built through routine, calm presence and validation — not insistence. Our caregivers use slow introductions, often spending the first few visits in the background before taking on direct tasks. Most families see meaningful acceptance within 1–2 weeks." },
      { q: "Can you handle wandering behaviour?", a: "Yes. Our safe-home audit identifies wandering risks (unlocked doors, garden gates, balcony access) and recommends modifications. Caregivers are trained in calm redirection rather than restraint, and in non-confrontational return-to-routine techniques." },
      { q: "Do you coordinate with our neurologist?", a: "Yes. With your consent we share a monthly behavioural and functional report with your treating neurologist or geriatrician, and align our non-pharmacological approach with their medication plan." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },

  "elder-care/palliative-care": {
    keywords:
      "palliative care home India, end of life care home, hospice care Delhi Noida Gurgaon, cancer palliative home, motor neurone disease care, dignified end of life, family respite palliative",
    overview: [
      "Palliative care is about comfort, presence and dignity — at home, where most people prefer to spend their final months. Mera Mate's palliative companions work alongside your palliative physician and family to manage symptoms, support the patient's preferences, and care for the family as much as the patient.",
      "Our team is trained in symptom-comfort positioning, gentle hygiene and feeding, pressure-area prevention, breathing and anxiety support, and the unique emotional landscape of end-of-life care. We coordinate with palliative physicians for medication management and provide overnight cover so family can rest.",
      "Cultural and spiritual sensitivity is central. We respect every family's wishes around prayers, rituals, dietary practices, and the presence of religious or community figures. Bereavement check-ins are included for the family in the weeks following loss — because care doesn't end at the moment of death.",
    ],
    whoFor: [
      { title: "End-stage cancer", body: "Patients in palliative phase of cancer needing comfort care, symptom management and family support." },
      { title: "End-stage heart failure", body: "Advanced cardiac patients managing breathlessness, fatigue and end-of-life conversations." },
      { title: "End-stage dementia", body: "Late-stage dementia patients receiving comfort-focused care rather than active treatment." },
      { title: "MND & neuro-degenerative", body: "Motor neurone disease, advanced Parkinson's and similar conditions in their final phase." },
    ],
    benefits: [
      { title: "Palliative physician coordination", body: "Direct daily communication with your treating palliative team for medication and symptom changes." },
      { title: "Symptom-comfort positioning", body: "Trained in pressure relief, breathing support, gentle repositioning for end-of-life comfort." },
      { title: "Cultural & spiritual respect", body: "Care plans built around your family's religious, cultural and dietary practices." },
      { title: "Family respite & bereavement", body: "Overnight cover for family rest, plus bereavement check-ins for several weeks after loss." },
    ],
    faqs: [
      { q: "When is the right time to start palliative care?", a: "Palliative care is not just end-of-life care — it can begin alongside curative treatment for serious illness. Most families wish they'd started sooner. If your loved one has a life-limiting illness, a palliative consult is appropriate at any stage." },
      { q: "Do you provide medical interventions?", a: "Our palliative companions provide non-clinical comfort care. Medical interventions (subcutaneous medication, syringe drivers, oxygen titration) are managed by our coordinated nursing team or your palliative physician — never freelanced." },
      { q: "Can you support the family after the death?", a: "Yes. Bereavement check-ins by our care lead are included for several weeks after a death. We can also connect families with grief support resources and community bereavement services where helpful." },
      COMMON_FAQ_INSURANCE,
      COMMON_FAQ_VERIFICATION,
      COMMON_FAQ_CANCEL,
    ],
  },
};

import { SUB_SEO_EXTRA } from "./sub-seo-extra";

// Merge new-taxonomy entries into SUB_SEO. Existing keys win on collision.
for (const [k, v] of Object.entries(SUB_SEO_EXTRA)) {
  if (!SUB_SEO[k]) SUB_SEO[k] = v;
}

export const findSubSEO = (serviceSlug: string, subSlug: string): SubSEO | undefined =>
  SUB_SEO[`${serviceSlug}/${subSlug}`];
