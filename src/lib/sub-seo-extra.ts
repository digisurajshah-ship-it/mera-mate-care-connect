// SEO content for the 33 expanded subcategory slugs introduced with the new
// services taxonomy. Merged into SUB_SEO from src/lib/sub-seo.ts.

import type { SubSEO } from "./sub-seo";

const FAQ_INSURANCE = {
  q: "Is this covered by Ayushman Bharat, CGHS or insurance?",
  a: "Yes. Mera Mate is empanelled with Ayushman Bharat PM-JAY, CGHS, ECHS and most major TPAs (Star, HDFC ERGO, ICICI Lombard, Niva Bupa). Cashless availability depends on city and policy — share your card at booking and our team confirms eligibility within minutes. GST-compliant invoices are issued for reimbursement.",
};
const FAQ_VERIFY = {
  q: "How are Mera Mate professionals verified?",
  a: "Every professional clears Aadhaar verification, address & reference checks, a police-record check, qualification audit and an in-person interview. Clinicians are cross-checked monthly against the relevant State Medical/Paramedical Council and re-verified every 12 months.",
};
const FAQ_CANCEL = {
  q: "What is your cancellation policy?",
  a: "Free cancellation up to 2 hours before any scheduled visit. Inside 2 hours a small ₹150 admin fee applies. Genuine medical emergencies are always free to cancel — just message dispatch.",
};
const FAQ_ARRIVAL = {
  q: "How fast can someone reach me in Delhi NCR?",
  a: "Average on-demand arrival is 12 minutes across Delhi, Noida, Greater Noida and Gurgaon. Scheduled visits are confirmed within 2 hours and include live GPS tracking with OTP verification at the door.",
};

const make = (
  kw: string,
  overview: [string, string, string],
  whoFor: { title: string; body: string }[],
  benefits: { title: string; body: string }[],
  faqs: { q: string; a: string }[],
): SubSEO => ({
  keywords: kw,
  overview,
  whoFor,
  benefits,
  faqs: [...faqs, FAQ_INSURANCE, FAQ_VERIFY, FAQ_CANCEL],
});

export const SUB_SEO_EXTRA: Record<string, SubSEO> = {
  // ───── CAREGIVER ─────
  "caregiver/elderly-care": make(
    "elderly care at home India, senior care Delhi Noida Gurgaon, parent caregiver India, attendant for old age, NRI parent care, female caregiver elderly, home care for senior citizens",
    [
      "Elderly care at home keeps seniors in the place they know best — their own home — with trained, background-verified caregivers who handle daily living, mobility, medication and companionship. Mera Mate dispatches across Delhi, Noida, Greater Noida and Gurgaon with same-day availability.",
      "Every caregiver clears Aadhaar verification, police-record clearance and an in-person interview. Care covers bathing, grooming, dressing, toileting, transfer support, meal prep, medication reminders, BP/sugar checks and companionship — from a few hours a day to full 24×7 live-in.",
      "NRI families receive WhatsApp updates, weekly written reports and a monthly video review with the care lead. Continuity is the default — the same primary caregiver plus one trained backup, so your parent sees a familiar face every shift.",
    ],
    [
      { title: "Seniors living alone", body: "Parents whose adult children have moved cities or abroad and need daily support and companionship." },
      { title: "Couples ageing at home", body: "Elderly couples where one spouse needs care and the other is unable to provide it safely." },
      { title: "NRI families", body: "Children abroad arranging transparent, accountable care for parents in India." },
      { title: "Post-illness seniors", body: "Recovering from a fall, surgery or hospitalisation and needing structured help to regain independence." },
    ],
    [
      { title: "Daily living support", body: "Bathing, grooming, dressing, toileting and mobility — done with dignity by trained hands." },
      { title: "Medication & vitals", body: "On-time medication, BP and blood-sugar tracking shared with family through the app." },
      { title: "Companionship & walks", body: "Daily conversation, reading, walks and outings — proven to slow cognitive decline." },
      { title: "Family WhatsApp updates", body: "Photo and shift updates to the family group — especially valued by NRI families." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can I get a female caregiver for my elderly mother?", a: "Yes. Female caregivers are available across all shifts. We match for language, cultural fit and modesty preferences." },
      { q: "What if I need a few hours instead of full-day care?", a: "Hourly visits start from a 4-hour minimum. Many families begin with morning bath-and-breakfast support and scale up as needs change." },
      { q: "Can caregivers manage diabetes and BP medication?", a: "Yes — reminders, oral medication and blood-glucose / BP checks are routine. Insulin administration is handled by our nursing tier if your parent needs injectables." },
    ],
  ),

  "caregiver/bedridden-patient-care": make(
    "bedridden patient care India, fully dependent patient attendant, bedsore prevention home, Ryle's tube feeding caregiver, catheter care attendant Delhi NCR",
    [
      "Bedridden patient care demands trained, patient hands — and a structured routine. Mera Mate caregivers are drilled in 2-hourly positioning, pressure-area inspection, sponge bath, perineal care, Ryle's-tube / PEG feeding assistance and catheter & diaper hygiene to keep your loved one comfortable and infection-free.",
      "Every shift begins with a head-to-toe pressure-sore check, vitals charting and a handover from the previous caregiver. Care plans are written by our senior nursing lead and reviewed every 30 days — escalation to a nurse is a single tap away.",
      "Families receive a written daily log covering intake, output, position changes, skin status and any concerns. The same primary caregiver plus a trained backup work the rota, so your patient sees consistent faces and routines that aid emotional comfort.",
    ],
    [
      { title: "Post-stroke patients", body: "Patients in the sub-acute or chronic phase of stroke needing structured bed-based care and turning." },
      { title: "Advanced dementia", body: "Late-stage dementia patients needing full assistance with all activities of daily living." },
      { title: "End-stage cancer", body: "Patients in the palliative phase requiring symptom-comfort positioning and gentle hygiene." },
      { title: "Spinal cord injury", body: "Complete or high-level incomplete SCI patients needing skilled long-term bedside care." },
    ],
    [
      { title: "2-hourly position changes", body: "Strict turning rota and skin checks to prevent grade I–IV pressure sores." },
      { title: "Tube-feeding assistance", body: "Ryle's tube and PEG feed timing, flushing and aspiration-precaution positioning." },
      { title: "Catheter & diaper hygiene", body: "Aseptic catheter care and frequent diaper change with barrier-cream protection." },
      { title: "Senior-nurse supervision", body: "Care plan and skin status reviewed every 30 days by our nursing lead." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How are pressure sores prevented?", a: "Strict 2-hourly position changes, pressure-relieving cushions, daily skin inspection and barrier creams. If a sore develops, our wound-care nursing tier is escalated within hours." },
      { q: "Can you manage Ryle's tube or PEG feeding?", a: "Yes. Caregivers are trained in feed timing, syringe technique, flushing and 30° head-elevation to reduce aspiration risk. A nurse re-inserts the Ryle's tube when needed." },
    ],
  ),

  "caregiver/post-surgery-care": make(
    "post surgery attendant India, post-op home care Delhi NCR, discharge to home recovery, knee replacement attendant, c-section recovery caregiver, cardiac surgery home attendant",
    [
      "The first 2–6 weeks after surgery decide your recovery trajectory. Mera Mate post-surgery attendants take over discharge-summary medication schedules, wound observation, mobility assistance and follow-up coordination so the family can focus on the patient — not the logistics.",
      "Care covers walker / crutch transfer support, safe stair technique, drain and dressing observation (escalated to nursing for change), bowel/bladder routine, medication adherence and timely flagging of red-flag symptoms. We work directly with your treating surgeon when needed.",
      "Plans are typically 12-hour day shifts, 24×7 cover for the first week post-discharge, then tapered as you regain independence. Physio handover and dietitian liaison are built in for patients on a multi-discipline recovery plan.",
    ],
    [
      { title: "Joint replacement", body: "Knee, hip and shoulder replacement patients needing structured first 6 weeks of recovery support." },
      { title: "Cardiac surgery", body: "Post-bypass, valve-replacement and angioplasty patients in the early home-recovery window." },
      { title: "C-section mothers", body: "New mothers recovering from C-section while learning to feed and bond with a newborn." },
      { title: "Abdominal surgery", body: "Post-laparotomy, hernia, gallbladder and bariatric patients needing mobility and wound watch." },
    ],
    [
      { title: "Discharge-summary handover", body: "Caregiver reads, photographs and follows your discharge plan to the letter — no missed medications." },
      { title: "Wound & drain observation", body: "Daily infection-watch with photo escalation to our nurses if anything looks concerning." },
      { title: "Mobility & walker training", body: "Safe transfer, walker, crutch and stair technique reinforced every visit." },
      { title: "Doctor follow-up co-ordination", body: "Lab visits, suture removal and review appointments organised end-to-end." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can the attendant come straight from the hospital?", a: "Yes. Many families book us to arrive at the ward 2 hours before discharge so the handover happens with the hospital team present." },
      { q: "Will the attendant change dressings?", a: "Attendants observe dressings and flag concerns. Sterile dressing change is performed by our nurses — bookable in the same plan." },
    ],
  ),

  "caregiver/icu-trained-attendant": make(
    "ICU trained attendant India, post ICU step down care, tracheostomy attendant home, ventilator weaning attendant Delhi NCR, critical care attendant",
    [
      "ICU-trained attendants bring hospital-grade discipline into the home. Our specialist tier has worked in tertiary-hospital ICUs and is comfortable around tracheostomies, ventilator alarms, suction equipment and continuous monitoring — supporting both your nursing team and the patient.",
      "Typical caseload: patients stepped down from ICU to home on long-term ventilation or tracheostomy, multi-organ recovery and long ventilator-weaning programs. Attendants chart vitals, recognise red-flag changes and follow a written escalation pathway to our nurses and your treating intensivist.",
      "These attendants do not replace ICU nurses — they multiply their capacity. They handle non-clinical bedside duties, alarm response, suction support and family communication so your nurse can focus on clinical interventions.",
    ],
    [
      { title: "Post-ICU step-down", body: "Patients discharged on tracheostomy, oxygen or BiPAP needing skilled bedside support at home." },
      { title: "Long-term ventilation", body: "Patients on invasive or non-invasive home ventilation requiring continuous human presence." },
      { title: "Multi-organ recovery", body: "Complex sepsis, multi-organ failure and long-stay ICU patients in the recovery phase." },
      { title: "Tracheostomy patients", body: "Stable tracheostomy patients needing suctioning support and stoma hygiene." },
    ],
    [
      { title: "Ventilator alarm awareness", body: "Trained to recognise circuit, pressure and apnoea alarms and respond per protocol." },
      { title: "Suction & airway support", body: "Sterile suctioning technique and inner-cannula cleaning under nurse supervision." },
      { title: "Continuous vitals charting", body: "Hourly SpO₂, HR, BP, RR and temperature logged in the app for the treating team." },
      { title: "Escalation pathway", body: "Written escalation tree to our senior nurses, intensivist on call and ambulance dispatch." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Do ICU-trained attendants replace a nurse?", a: "No — they complement nursing care. They cover continuous bedside presence, alarm response and non-clinical duties so your nurse can focus on clinical interventions." },
      { q: "Can you also arrange the ventilator and equipment?", a: "Yes. We coordinate ventilator, suction machine, oxygen concentrator and pulse oximeter rentals with vetted partners — typically delivered within 24 hours." },
    ],
  ),

  "caregiver/dementia-care": make(
    "dementia care at home India, Alzheimer's home caregiver Delhi NCR, sundowning management, validation therapy caregiver, ARDSI trained caregiver",
    [
      "Dementia care is its own specialism. Mera Mate's dementia-trained caregivers use validation therapy, reminiscence work, sensory engagement and structured routines drawn from ARDSI-aligned training to keep loved ones calm, oriented and dignified.",
      "Care plans address the practical and the behavioural: bathing without distress, mealtime cues, safe-wandering supervision, sundowning de-escalation and night-time agitation. A home-safety audit (door alarms, removal of fall risks, identification bracelet) is part of the first visit.",
      "Families are coached too. We hold a structured family training session in the first week so spouses and adult children learn the techniques that work — and respite shifts are built into the rota so primary family caregivers can rest.",
    ],
    [
      { title: "Early-stage dementia", body: "Patients newly diagnosed with Alzheimer's or vascular dementia needing structured routine and orientation." },
      { title: "Sundowning patients", body: "Loved ones with evening agitation, restlessness or aggression needing trained de-escalation." },
      { title: "Advanced dementia", body: "Late-stage patients needing full assistance and comfort-focused care at home." },
      { title: "Family carers needing respite", body: "Spouses or children currently caring full-time and needing scheduled rest." },
    ],
    [
      { title: "Validation & reminiscence", body: "Evidence-based communication techniques that reduce distress and preserve dignity." },
      { title: "Sundowning de-escalation", body: "Structured evening routine, lighting, music and redirection to manage agitation." },
      { title: "Home-safety audit", body: "First-visit audit covering wandering risk, fall risk, kitchen safety and ID measures." },
      { title: "Family training included", body: "Structured family coaching so the techniques continue between caregiver shifts." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "My father gets aggressive at bath time — can your caregiver handle it?", a: "Yes. Bath-time resistance is one of the most common dementia challenges. We use sensory preparation, choice-giving, distraction and validation rather than confrontation — and we'll coach the family on the same techniques." },
      { q: "What about wandering?", a: "The first-visit safety audit covers door alarms, ID bracelet, GPS tracker options and safe-area planning. Caregivers are trained never to physically restrain — only to redirect safely." },
    ],
  ),

  "caregiver/night-shift-caregiver": make(
    "night caregiver India, overnight attendant Delhi Noida Gurgaon, night shift attendant elderly, overnight care for parents, sundowning night care",
    [
      "A night-shift caregiver gives the whole family back its sleep. Mera Mate dispatches trained overnight attendants (typically 10 PM – 7 AM) for seniors needing toileting, repositioning, medication or simple reassurance through the night.",
      "Night cover is especially valuable for dementia sundowning, post-operative recovery, palliative comfort and patients at fall risk who get up in the dark. Caregivers stay awake through the shift and respond immediately — no fumbling for the call bell.",
      "Morning handover includes a written log of toileting, position changes, medication doses, sleep quality and any concerns. Continuity is built in — the same caregiver plus a trained backup work the night rota so the patient sees a familiar face.",
    ],
    [
      { title: "Night-time falls risk", body: "Seniors who wake to use the bathroom and have already had a fall or near-fall in the dark." },
      { title: "Dementia sundowning", body: "Loved ones with evening or night-time agitation, wandering or sleep-cycle disruption." },
      { title: "Post-op recovery", body: "Patients in the first week post-surgery needing turning, medication and call-bell response." },
      { title: "Palliative comfort", body: "End-of-life patients where night-time presence brings the family peace and rest." },
    ],
    [
      { title: "Awake through the shift", body: "Caregivers stay awake — not 'on call' — and respond immediately when needed." },
      { title: "Toileting & turn-over", body: "Toileting on demand and 2-hourly turn-over for bedbound patients to prevent pressure sores." },
      { title: "Night-time medication", body: "On-time night doses and pre-dawn medication delivered without missing the schedule." },
      { title: "Morning handover report", body: "Written log handed to family or day caregiver covering the full night." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Will the caregiver sleep?", a: "No — night-shift caregivers stay awake through the 9-hour shift. They are scheduled to rest in the day so the night vigil is genuine, not 'on call'." },
      { q: "Can I book night shifts only on weekends?", a: "Yes. Pattern flexibility is built in — weekend-only, alternate nights, or 7-night blocks are all standard. Book through the app or call dispatch." },
    ],
  ),

  "caregiver/child-caregiver": make(
    "child caregiver India, kids attendant Delhi Noida Gurgaon, special needs caregiver child, after school caregiver India, autism trained caregiver",
    [
      "A trained child caregiver gives working parents reliable, gentle hands at home. Mera Mate caregivers handle feeding, hygiene, school pickup and homework supervision, play and reading time — with optional special-needs training for autism, ADHD and developmental delays.",
      "Every caregiver clears Aadhaar verification, police-record check, address verification and an in-person interview before joining. Female caregivers are the default for younger children; male caregivers are available on request. Language and cultural matching is part of the brief.",
      "Care can be hourly (after-school cover), full-day for working parents, or short-term for school holidays and post-illness convalescence. A senior nursing lead supervises any caregiver placed with a medically complex child.",
    ],
    [
      { title: "Working parents", body: "Dual-career families needing reliable after-school or full-day care while they work." },
      { title: "Special-needs children", body: "Children with autism, ADHD, Down syndrome or developmental delays needing trained one-to-one support." },
      { title: "Post-illness convalescence", body: "Children recovering from surgery, severe infection or hospital stay needing structured care." },
      { title: "Premature-birth follow-up", body: "Families of preterm infants in the high-vigilance first year of life." },
    ],
    [
      { title: "Age-appropriate feeding", body: "Solids, finger food, toddler meals and school lunchboxes handled with kindness." },
      { title: "School pickup & homework", body: "Pickup, snack, homework supervision and structured play in the afternoon." },
      { title: "Special-needs trained", body: "Caregivers with documented training in autism, ADHD or developmental delay support." },
      { title: "Female caregivers default", body: "Female-only caregivers as the default for young children — male available on request." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Are caregivers trained to handle special-needs children?", a: "Yes — we have a dedicated tier of caregivers with documented training in autism spectrum support, ADHD behavioural strategies and sensory-integration play. Tell us your child's needs at booking and we'll match accordingly." },
      { q: "What's the difference between a child caregiver and a nanny?", a: "A nanny is typically full-time long-term residential help. Our caregivers are professionally trained, vetted and managed by Mera Mate — with backup cover, app-based scheduling and supervisory escalation built in." },
    ],
  ),

  "caregiver/female-caregiver": make(
    "female caregiver India, female attendant Delhi Noida Gurgaon, female caregiver for elderly mother, post partum caregiver female, modesty respecting caregiver India",
    [
      "Female caregivers are the default for many Indian families — for elderly mothers, post-partum mothers, gynae post-op patients and any household where same-gender personal care matters. Mera Mate maintains a deep female caregiver bench across Delhi, Noida, Greater Noida and Gurgaon.",
      "Care covers bathing, grooming, dressing, toileting, mobility, medication reminders, meal preparation and companionship — delivered with the cultural and modesty sensitivity many families need. Language and dietary matching (vegetarian, Jain, regional cuisine) is part of the brief.",
      "Same caregiver continuity plus a trained female backup keeps the rota familiar. For post-partum mothers we offer specialist maternity-trained caregivers comfortable supporting newborn care alongside mother recovery.",
    ],
    [
      { title: "Elderly mothers", body: "Senior ladies who prefer same-gender personal care — bathing, grooming, toileting." },
      { title: "Post-partum mothers", body: "New mothers in the 6-week recovery window needing physical and practical support." },
      { title: "Gynae post-op", body: "Hysterectomy, ovarian, breast surgery patients needing modesty-respecting recovery support." },
      { title: "Modesty-sensitive families", body: "Households where cultural or religious preference requires same-gender caregivers." },
    ],
    [
      { title: "Same-gender hygiene care", body: "Bathing, grooming and intimate hygiene by a trained female caregiver." },
      { title: "Post-partum specialism", body: "Maternity-trained caregivers comfortable with mother and newborn together." },
      { title: "Cultural & language match", body: "Hindi, Bengali, Tamil, Marathi, Punjabi, Malayalam — matched at booking." },
      { title: "Female-only backup", body: "Continuity is preserved — the backup caregiver is also female, no last-minute surprises." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Is the backup caregiver also female?", a: "Yes. When you book a female caregiver, the backup on standby is also female — your modesty preference is honoured even during caregiver swap-outs." },
      { q: "Can the caregiver help with newborn care too?", a: "Yes — our post-partum trained caregivers comfortably support mother recovery and newborn bathing, feeding and burping together." },
    ],
  ),

  "caregiver/male-caregiver": make(
    "male caregiver India, male attendant Delhi Noida Gurgaon, male caregiver for father, heavy transfer caregiver, post stroke male attendant",
    [
      "Male caregivers are essential for heavier transfers, mobility support and households where same-gender personal care for male patients matters. Mera Mate maintains a trained male caregiver bench across Delhi NCR for post-stroke, spinal-injury, senior gentlemen and post-amputation patients.",
      "Care covers bed-to-chair transfers, wheelchair and outdoor mobility, lift and stair-climb assistance, male intimate hygiene, dressing, medication reminders and companionship. Caregivers are physically trained in safe-lifting technique to protect both patient and themselves.",
      "Same caregiver continuity plus a trained male backup keeps the rota familiar. For complex transfers (stroke, SCI, bariatric patients) we deploy our advanced-mobility tier with documented training in two-person transfers and Hoyer-lift use.",
    ],
    [
      { title: "Post-stroke gentlemen", body: "Male stroke survivors needing strong, safe transfer and mobility support." },
      { title: "Spinal cord injury", body: "Male SCI patients needing skilled transfer support and wheelchair-mobility assistance." },
      { title: "Senior gentlemen", body: "Elderly men who prefer same-gender personal care and outdoor mobility support." },
      { title: "Post-amputation", body: "Male amputees in the early home-rehab phase needing transfer and prosthetic-training support." },
    ],
    [
      { title: "Heavy transfer technique", body: "Trained in safe-lifting and two-person transfer to protect patient and caregiver." },
      { title: "Wheelchair & outdoor mobility", body: "Confident with wheelchair handling on ramps, stairs and Indian street terrain." },
      { title: "Male personal hygiene", body: "Bathing, shaving and intimate hygiene by a trained male caregiver." },
      { title: "Male-only backup", body: "Backup caregiver is also male — continuity of gender preference even during swaps." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can you handle very heavy patients?", a: "Yes — our advanced-mobility tier is trained in two-person transfers and Hoyer-lift use. For bariatric or high-dependency patients we deploy two caregivers as standard." },
      { q: "Is a male caregiver available for night shifts too?", a: "Yes. Male caregivers are available across all shift patterns including overnight and 24×7 live-in cover." },
    ],
  ),

  // ───── PHYSIOTHERAPY ─────
  "physiotherapy/neuro-physiotherapy": make(
    "neuro physiotherapy India, stroke rehab at home, Parkinson's physio Delhi NCR, MS physiotherapist, spinal cord injury physio, Bobath NDT physio India",
    [
      "Neurological physiotherapy is a specialism. Mera Mate's neuro-physios hold MPT (Neurology) or equivalent with documented Bobath, NDT or motor-relearning training — and experience across stroke, Parkinson's, multiple sclerosis, spinal-cord injury and traumatic brain injury.",
      "Sessions are intensive and evidence-based: task-specific training, gait re-education, balance and spasticity work, mirror therapy and functional electrical stimulation where indicated. Family handling coaching is built in — recovery depends on what happens between sessions as much as during them.",
      "Progress is tracked with validated scales (Berg Balance, Fugl-Meyer, UPDRS, Modified Ashworth) and shared with your neurologist quarterly. Most patients start at 4–5 sessions/week in the early phase, tapering as gains consolidate.",
    ],
    [
      { title: "Stroke survivors", body: "Acute, sub-acute or chronic stroke at any phase — upper-limb, gait, balance and aphasia-supportive work." },
      { title: "Parkinson's patients", body: "LSVT-BIG-concept exercises, gait freezing strategies, balance and posture across PD stages." },
      { title: "Multiple sclerosis", body: "Fatigue-managed, function-focused physio across MS subtypes and relapse phases." },
      { title: "Spinal cord injury", body: "Transfer training, wheelchair skills, standing programs and respiratory work for SCI patients." },
    ],
    [
      { title: "Bobath / NDT trained", body: "Senior neuro-physios with documented Bobath, NDT or motor-relearning concept training." },
      { title: "Validated outcome tracking", body: "Berg Balance, Fugl-Meyer, UPDRS and Modified Ashworth scored at every milestone." },
      { title: "Family handling coaching", body: "Family trained on safe transfers, positioning and home-exercise supervision every visit." },
      { title: "Neurologist coordination", body: "Quarterly progress reports shared with your treating neurologist." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How long does neuro recovery take?", a: "It's non-linear. Most rapid gains usually come in the first 3–6 months but meaningful improvement continues for years with the right intensity. We set 30-day micro-goals and review quarterly." },
      { q: "Can you treat children with cerebral palsy?", a: "Yes — see our Pediatric Physiotherapy service for play-based, family-integrated CP and developmental-delay programs." },
    ],
  ),

  "physiotherapy/sports-physiotherapy": make(
    "sports physiotherapy India, ACL rehab home, cricket injury physio, marathon physio Delhi NCR, dry needling sports physio, return to sport physio India",
    [
      "Sports physiotherapy is about return-to-play, not just pain relief. Mera Mate's sports physios treat ACL/MCL injuries, hamstring & groin strains, rotator cuff problems, tennis elbow, plantar fasciitis, shin splints and concussion — at your home, society gym or local ground across Delhi NCR.",
      "Plans combine hands-on manual therapy, dry needling where indicated, progressive loading and sport-specific drills. Cricket, badminton, football, marathon, CrossFit and Hyrox athletes are a big part of our caseload — we coordinate with your coach and share session notes after every visit.",
      "Phased return-to-sport milestones (strength, power, sport-specific drills) replace vague 'rest for 2 weeks' advice. Most athletes return stronger and less injury-prone than they were before.",
    ],
    [
      { title: "Weekend warriors", body: "Sunday cricketers, runners and gym-goers nursing a strain who can't wait a week for a clinic." },
      { title: "Academy athletes", body: "School and college cricketers, footballers and swimmers needing managed return timelines." },
      { title: "Endurance runners", body: "Marathon and ultra runners managing IT-band, plantar fasciitis, runner's knee or shin splints." },
      { title: "Strength & CrossFit", body: "Lifters with shoulder impingement, low-back niggles or post-WOD chronic strain." },
    ],
    [
      { title: "Dry needling & manual therapy", body: "Trigger-point release, myofascial work and IMS dry needling delivered at home." },
      { title: "Return-to-sport milestones", body: "Phased loading with strength, power and sport-specific drill benchmarks before clearance." },
      { title: "Strapping & taping", body: "Kinesio and rigid sports tape applied each session, with technique you can repeat for match day." },
      { title: "Concussion management", body: "VOMS screening and gradual exertion protocol for safe return after head injury." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can the physio come to my society gym or ground?", a: "Yes — sessions in society gyms, parks, badminton and cricket grounds are routine. Mention the location in booking notes; the physio brings portable equipment." },
      { q: "Do you offer concussion testing?", a: "Yes — sports physios are trained in VOMS and the SCAT5 return-to-play protocol. Complex cases are co-managed with a sports physician." },
    ],
  ),

  "physiotherapy/ortho-physiotherapy": make(
    "ortho physiotherapy India, back pain physio home, frozen shoulder physio Delhi NCR, knee OA physiotherapy, cervical spondylosis physio, fracture rehab home",
    [
      "Orthopaedic physiotherapy resolves the everyday musculoskeletal complaints that wreck quality of life — low back pain, frozen shoulder, cervical spondylosis, knee osteoarthritis, post-fracture stiffness. Mera Mate dispatches council-registered ortho physios across Delhi, Noida, Greater Noida and Gurgaon.",
      "Sessions combine manual mobilisation, muscle energy techniques, IFT/TENS/ultrasound electrotherapy, posture correction and a tailored home-exercise program. The goal is durable change — not just pain relief that returns next month.",
      "Most ortho conditions respond within 6–10 sessions. We track range of motion, pain scores and functional outcome at every visit so progress is visible and the plan can be adapted. For post-surgical orthopaedic care, our Post-Surgery Rehabilitation service is the better fit.",
    ],
    [
      { title: "Desk-job back & neck pain", body: "IT professionals and office workers with chronic low-back or cervical pain from prolonged sitting." },
      { title: "Frozen shoulder", body: "Adhesive capsulitis patients in any phase — freezing, frozen or thawing." },
      { title: "Knee OA", body: "Middle-aged and senior patients with painful knee osteoarthritis wanting to delay or avoid surgery." },
      { title: "Post-fracture rehab", body: "Post-cast or post-fixation rehabilitation for upper and lower limb fractures." },
    ],
    [
      { title: "Manual mobilisation", body: "Joint and soft-tissue mobilisation by hand — the most evidence-based ortho intervention." },
      { title: "Electrotherapy at home", body: "IFT, TENS and ultrasound brought to your home — no travel to a clinic." },
      { title: "Posture correction", body: "Ergonomic audit of your workstation and posture coaching to prevent recurrence." },
      { title: "Home-exercise prescription", body: "Tailored programme with progress photos and video — not a generic handout." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How many sessions will I need?", a: "Most ortho conditions resolve in 6–10 sessions. Chronic complaints (>3 months) may need 12+ with progressive loading. We re-assess at session 5 and adjust the plan." },
      { q: "Will you bring the IFT or TENS machine?", a: "Yes. Our physios carry portable IFT, TENS, ultrasound and dry-needling kit as needed." },
    ],
  ),

  "physiotherapy/pediatric-physiotherapy": make(
    "pediatric physiotherapy India, cerebral palsy physio home, developmental delay therapy, torticollis baby physio, Down syndrome physio, child physiotherapist Delhi NCR",
    [
      "Paediatric physiotherapy is play-based, family-integrated and child-led. Mera Mate's paediatric physios are specifically trained in NDT, sensory integration and child-development milestones — working with cerebral palsy, developmental delay, torticollis, Down syndrome and post-orthopaedic rehab.",
      "Sessions happen on the child's terms — on the floor, with toys, through play. Parents are active partners; every session ends with a short home-program demo so the child practises through the week. Progress is tracked with the right paediatric outcome measures (GMFM, AIMS).",
      "We coordinate with your paediatrician, OT and speech therapist for joined-up care. Many families combine paediatric physio with our paediatric nutrition service for a complete developmental program.",
    ],
    [
      { title: "Cerebral palsy", body: "Children across GMFCS levels needing NDT-based handling, stretching and functional training." },
      { title: "Developmental delay", body: "Babies and toddlers not meeting motor milestones — sitting, crawling, walking — on schedule." },
      { title: "Torticollis", body: "Babies with congenital muscular torticollis needing stretching and positional therapy." },
      { title: "Down syndrome", body: "Children with Down syndrome needing tone, strength and gross-motor milestone support." },
    ],
    [
      { title: "Play-based therapy", body: "Toy-led sessions that feel like fun, not therapy — adherence is dramatically better." },
      { title: "NDT & sensory integration", body: "Senior paediatric physios with formal NDT and sensory-integration training." },
      { title: "Parent coaching", body: "Every session ends with a 5-minute home program so families practise between visits." },
      { title: "Multidisciplinary coordination", body: "Direct liaison with paediatrician, OT and speech therapist for shared goals." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How young can you start paediatric physio?", a: "From 6 weeks of age for torticollis or developmental concerns. Early intervention is consistently the biggest predictor of outcome." },
      { q: "Will my child sit still for a session?", a: "Probably not — and that's fine. Sessions are designed around play, not stillness. Parents stay close and the physio adapts to the child's rhythm." },
    ],
  ),

  "physiotherapy/geriatric-physiotherapy": make(
    "geriatric physiotherapy India, senior physio home Delhi NCR, fall prevention physio, balance training elderly, osteoporosis physio, post fall rehab senior",
    [
      "Geriatric physiotherapy is about keeping seniors strong, balanced and independent — and out of hospital. Mera Mate's senior-focused physios deliver fall-prevention programs, balance training, joint mobility work, post-fall rehab and chronic-pain management at home.",
      "Every program starts with a Berg Balance and Timed-Up-and-Go (TUG) assessment plus a home-safety audit (bathroom, bedside, stairs, rugs). From there we build a progressive plan — most seniors see meaningful balance and strength gains within 6 weeks.",
      "For seniors recovering from a hip fracture, stroke or major illness, intensive home-based geriatric physio is one of the strongest predictors of return to independence. We coordinate with your geriatrician, orthopaedic surgeon or physician for joined-up care.",
    ],
    [
      { title: "Falls & balance loss", body: "Seniors who have fallen — or nearly fallen — and need a structured fall-prevention program." },
      { title: "Osteoporosis", body: "Patients on bone-protection therapy needing safe-loading exercise and posture work." },
      { title: "Knee or hip OA", body: "Seniors with joint OA wanting to maintain function and delay or avoid replacement surgery." },
      { title: "Post-hip-fracture", body: "Senior patients post hip-fracture surgery needing intensive home-based rehabilitation." },
    ],
    [
      { title: "Berg Balance & TUG", body: "Validated balance and mobility assessment at intake and at every milestone." },
      { title: "Fall-prevention exercise", body: "Otago and evidence-based fall-prevention exercise programs at home." },
      { title: "Home-safety audit", body: "Bathroom, bedside, stairs and lighting audit included in the first visit." },
      { title: "Geriatrician coordination", body: "Quarterly progress reports for your geriatrician or treating physician." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "My mother is afraid of falling — will she manage exercise?", a: "Yes. Fear of falling is itself a fall risk — and the right kind of supervised exercise reduces both fear and risk. Most patients are surprised by how much they can do safely." },
      { q: "Does Ayushman Bharat cover geriatric physio?", a: "Yes — most empanelled physiotherapy is covered under Ayushman Bharat PM-JAY. Our team confirms eligibility before booking." },
    ],
  ),

  "physiotherapy/home-exercise-therapy": make(
    "home exercise therapy India, supervised home workout, post COVID exercise plan, deconditioning rehab India, cardiac rehab maintenance home, chronic pain exercise Delhi NCR",
    [
      "Home Exercise Therapy is supervised, structured exercise prescription for people who don't need a hands-on physio session but do need expert guidance, accountability and progression. Ideal for chronic-pain management, post-COVID deconditioning, lifestyle weight-loss support and cardiac-rehab maintenance.",
      "Your physio designs a tailored programme using body-weight, resistance bands and any home equipment you have. Sessions are part hands-on, part supervised exercise, with progression reviewed weekly through the app. Goal-setting is measurable — strength, endurance, function — not vague 'feel better' targets.",
      "Most clients commit to 8–12 weeks. The model bridges the gap between expensive ongoing 1:1 physio and unsupervised gym work — keeping clinical oversight while building independent exercise habits.",
    ],
    [
      { title: "Chronic pain patients", body: "Adults with chronic low-back, shoulder or knee pain needing graded exercise without flare-ups." },
      { title: "Post-COVID deconditioning", body: "Long-COVID patients needing slow, paced reconditioning under physio supervision." },
      { title: "Cardiac rehab maintenance", body: "Post-MI or post-stent patients past formal cardiac rehab needing ongoing supervised exercise." },
      { title: "Weight-loss support", body: "Adults on a weight-loss journey needing exercise prescription that protects joints." },
    ],
    [
      { title: "Tailored prescription", body: "Programme designed for your goals, equipment and starting fitness — not generic." },
      { title: "Resistance & body-weight", body: "Bands and body-weight work — no gym membership needed." },
      { title: "Progress-tracking app", body: "Sets, reps and progression logged in the app with weekly physio review." },
      { title: "Goal-based reviews", body: "Strength, endurance and function re-tested every 4 weeks and the plan re-tuned." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Is this just personal training?", a: "No — it's clinical exercise prescription by a registered physiotherapist with medical context. Personal trainers don't have the qualifications to manage chronic conditions or post-illness recovery." },
      { q: "Do I need any equipment?", a: "Minimal — a yoga mat and resistance bands (we can recommend). Anything additional is optional." },
    ],
  ),

  // ───── DIETITIAN ─────
  "dietitian/weight-loss-diet": make(
    "weight loss dietitian India, PCOS diet plan Delhi NCR, sustainable weight loss India, Indian weight loss meal plan, GLP-1 nutrition support, metabolic syndrome diet",
    [
      "Sustainable weight loss is not about willpower — it's about metabolic understanding, habit redesign and the right plan for your body. Mera Mate's IDA-registered dietitians build evidence-based weight management plans for obesity, PCOS, pre-diabetes, metabolic syndrome and post-bariatric recovery.",
      "Plans start with a comprehensive intake: medical history, body composition, recent labs (fasting insulin, HbA1c, thyroid, lipids), eating patterns and lifestyle. Region-specific Indian meals, habit-stacking strategies and weekly accountability turn knowledge into actual change.",
      "For patients on GLP-1 medications (semaglutide, tirzepatide) we provide structured nutritional support to manage side effects, preserve lean mass and build sustainable eating habits beyond the medication phase. Family-meal compatibility is non-negotiable.",
    ],
    [
      { title: "PCOS & PCOD", body: "Insulin-resistant women managing weight, cycles, cravings and androgens through targeted nutrition." },
      { title: "Pre-diabetes & metabolic syndrome", body: "Adults with elevated fasting glucose, HbA1c 5.7–6.4% or central obesity reversing course." },
      { title: "Post-bariatric patients", body: "Structured post-surgery nutrition through liquid, soft and solid phases." },
      { title: "GLP-1 medication users", body: "Patients on semaglutide or tirzepatide needing nutritional support and lean-mass preservation." },
    ],
    [
      { title: "Body-composition tracking", body: "Skin-fold, circumference and BIA — fat loss, not just scale weight." },
      { title: "Habit-stacking coaching", body: "Behaviour-design approach so changes stick beyond the 12-week program." },
      { title: "Family-meal compatible", body: "Your plan works with the family table — no separate cooking marathons." },
      { title: "GLP-1 medication support", body: "Side-effect management, protein protection and post-medication transition plans." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How much weight can I realistically lose?", a: "Healthy, sustainable loss is 0.5–1% of body weight per week. We focus on body composition (fat loss, muscle preservation), not just the scale." },
      { q: "Do I have to give up rice or roti?", a: "No. Quantities, type (brown rice, millet rotis), pairing and timing matter more than elimination. Sustainable beats restrictive every time." },
    ],
  ),

  "dietitian/diabetes-diet": make(
    "diabetes diet plan India, Type 2 diabetes dietitian Delhi NCR, gestational diabetes diet, carb counting India, HbA1c reduction diet, vegetarian diabetic plan",
    [
      "Diabetes nutrition is medical nutrition therapy — evidence-based, individualised, lab-driven. Mera Mate's IDA-registered diabetes dietitians work with Type 1, Type 2 and gestational diabetes patients to build plans rooted in your kitchen, labs and lifestyle.",
      "Plans cover carb counting and glycaemic-load planning, insulin-meal pairing (for insulin users), vegetarian and non-vegetarian options, festival and travel strategies, and lab-driven plan refreshes. We coordinate directly with your endocrinologist when needed.",
      "Most patients see meaningful HbA1c reduction within 3 months — without ditching rice, roti or family meals. Sustainable change beats fad approaches that collapse after the first festival.",
    ],
    [
      { title: "Newly diagnosed Type 2", body: "Patients in the first year post-diagnosis needing structured education and a sustainable plan." },
      { title: "Type 1 diabetics", body: "Insulin-dependent patients needing precise carb counting and insulin-meal pairing." },
      { title: "Gestational diabetes", body: "Pregnant women managing GDM with a baby-safe, controlled-carb Indian meal plan." },
      { title: "Pre-diabetes reversal", body: "Adults with HbA1c 5.7–6.4% wanting to prevent progression to Type 2." },
    ],
    [
      { title: "HbA1c-driven planning", body: "Plan refreshes every fortnight based on home glucose readings and quarterly HbA1c." },
      { title: "Vegetarian-friendly", body: "Most of our diabetic caseload is vegetarian — pulses, dairy, paneer, soy work brilliantly." },
      { title: "Festival & travel strategy", body: "Diwali, Eid, weddings and travel — plans that survive real life." },
      { title: "Endocrinologist coordination", body: "Direct liaison with your treating doctor for shared decisions on medication and diet." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "I'm a vegetarian diabetic — can you build a plan that works?", a: "Absolutely — most of our diabetic caseload is vegetarian. Pulses, dairy, paneer, soy and nuts plus careful carb sequencing produce excellent HbA1c outcomes." },
      { q: "Will I have to give up rice?", a: "No — rice (brown, hand-pounded or controlled-portion white) is part of most Indian diabetic plans. Quantity, pairing and timing are what matter." },
    ],
  ),

  "dietitian/cardiac-diet": make(
    "cardiac diet plan India, post MI dietitian Delhi NCR, post angioplasty diet, hyperlipidaemia diet, DASH diet India, heart failure nutrition",
    [
      "Cardiac nutrition is one of the highest-impact interventions in medicine — second only to medication adherence in cardiovascular secondary prevention. Mera Mate's cardiac dietitians build post-MI, post-stent, hyperlipidaemia and heart-failure plans using DASH and Mediterranean-Indian hybrid approaches.",
      "Plans cover sodium and saturated-fat targets, omega-3 and fibre optimisation, lipid-panel interpretation, alcohol guidance and family-meal compatibility. We coordinate with your cardiologist for shared decisions on intensive lipid management and lifestyle prescription.",
      "Most patients see meaningful lipid panel improvement within 8–12 weeks. The plan is built to be sustainable for life — not a 3-month crash that collapses back to the old pattern.",
    ],
    [
      { title: "Post-MI patients", body: "Patients in the year after a heart attack needing structured secondary prevention nutrition." },
      { title: "Post-angioplasty / CABG", body: "Patients post-stent or bypass surgery building life-long cardiac-protective eating." },
      { title: "Hyperlipidaemia", body: "Adults with high LDL or triglycerides managing through diet alongside or instead of statins." },
      { title: "Heart failure", body: "Patients managing fluid balance, sodium restriction and protein needs in HF." },
    ],
    [
      { title: "Sodium & saturated fat targets", body: "Quantified daily targets translated into actual Indian meals — not vague advice." },
      { title: "Omega-3 & fibre optimisation", body: "Plant and (where appropriate) fish-based omega-3 sources built into the weekly plan." },
      { title: "Lipid-panel interpretation", body: "Fortnightly plan refresh based on home log; quarterly lipid panel re-review." },
      { title: "Cardiologist coordination", body: "Direct liaison with your cardiologist for shared decisions on diet and medication." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Does this mean no ghee or oil?", a: "No — sensible quantities of mustard oil, cold-pressed groundnut oil and even ghee are part of most cardiac plans. Total saturated-fat intake matters more than blanket elimination." },
      { q: "Can I drink alcohol?", a: "Honest answer — less is better. Most cardiac patients are advised under 7 standard drinks/week, none in heart failure. We'll discuss your specific situation." },
    ],
  ),

  "dietitian/pregnancy-diet": make(
    "pregnancy diet plan India, gestational diabetes diet, trimester nutrition India, iron folate pregnancy, anaemia pregnancy diet, GDM Indian meal plan",
    [
      "Pregnancy nutrition supports two lives. Mera Mate's pregnancy dietitians build trimester-specific plans for healthy weight gain, iron-folate-calcium optimisation, morning sickness management and gestational diabetes — all in a vegetarian-friendly Indian-meal framework.",
      "Plans evolve through trimesters: first-trimester nausea and food aversions, second-trimester increased nutritional demand, third-trimester optimisation for delivery and breastfeeding preparation. We coordinate directly with your obstetrician when needed.",
      "For GDM patients we build a controlled-carb plan that keeps mother and baby safe — most GDM cases can be managed primarily through diet with close monitoring. Iron-deficiency anaemia, very common in Indian pregnancies, gets a focused dietary plus supplement protocol.",
    ],
    [
      { title: "First-trimester nausea", body: "Pregnant women managing morning sickness, food aversions and the need to nourish despite nausea." },
      { title: "GDM patients", body: "Women diagnosed with gestational diabetes needing controlled-carb Indian meal planning." },
      { title: "Anaemic mothers", body: "Iron-deficiency anaemia management through diet and supplement coordination." },
      { title: "Hyperemesis gravidarum", body: "Severe pregnancy nausea/vomiting needing tolerable, calorie-dense small meals." },
    ],
    [
      { title: "Trimester-wise targets", body: "Calorie, protein, iron and calcium targets matched to trimester — not generic." },
      { title: "GDM-friendly meal plans", body: "Controlled-carb Indian meals that keep glucose readings safe for mother and baby." },
      { title: "Vegetarian-friendly", body: "Most Indian pregnancies are vegetarian — we make the nutrient math work without meat." },
      { title: "Obstetrician coordination", body: "Direct liaison with your treating obstetrician for shared decisions." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "I have severe morning sickness — what should I eat?", a: "Small, frequent, cold or room-temperature meals; ginger, lemon, dry foods like khakhra. We'll build a tolerable plan and add B6 (with your obstetrician) if needed." },
      { q: "Can GDM be managed without insulin?", a: "Often, yes — the majority of GDM cases respond to diet and gentle exercise. Insulin is added only if home glucose readings remain above target despite a well-followed plan." },
    ],
  ),

  "dietitian/child-nutrition": make(
    "child nutrition plan India, fussy eater dietitian Delhi NCR, kids growth chart diet, food allergy child plan, school lunchbox planner, teen nutrition India",
    [
      "Children are not small adults — and child nutrition is its own field. Mera Mate's paediatric dietitians work with families from weaning through teen years on fussy eating, growth concerns, food allergies, school-lunchbox planning and adolescent performance nutrition.",
      "Plans are judgement-free and family-friendly. We coach the family-feeding dynamic alongside the food — because forcing children to eat rarely works, and supportive structure usually does. WHO/IAP growth-chart interpretation is part of every first consult.",
      "For allergies and intolerances (cow's milk protein allergy, lactose, egg, gluten) we build safe, varied plans and coordinate with your paediatrician or paediatric allergist. Teen plans include body-image-safe, performance-focused guidance.",
    ],
    [
      { title: "Fussy eaters (1–8 yrs)", body: "Children with limited food repertoire, mealtime battles or sensory-related food refusal." },
      { title: "Growth concerns", body: "Children plotting below or above expected weight/height percentiles for their age." },
      { title: "Food allergies", body: "CMPA, lactose, egg, gluten and multi-allergen children needing safe meal plans." },
      { title: "Teen nutrition", body: "Adolescents managing puberty growth, sport performance or early body-image concerns." },
    ],
    [
      { title: "Growth-chart guided", body: "WHO/IAP percentile interpretation drives the plan — not parental anxiety alone." },
      { title: "Fussy-eater playbook", body: "Food-chaining, sensory exposure and family-meal restructuring — not force-feeding." },
      { title: "Allergy-safe planning", body: "Detailed plans for CMPA, lactose, egg and gluten with hidden-source guidance." },
      { title: "School lunchbox planner", body: "Weekly lunchbox plans your child will actually eat — balanced and Indian-school-friendly." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "My child only eats 5 foods — can you help?", a: "Yes. Fussy eating is our most common paediatric consult. Stepped food-chaining, sensory exposure and family-meal restructuring produce meaningful repertoire expansion in most families within 8–12 weeks." },
      { q: "Is my child underweight?", a: "Plotting on the WHO/IAP growth chart is step one. Many parents worry needlessly because their child is small relative to peers — what matters is consistent growth along the child's own percentile." },
    ],
  ),

  "dietitian/senior-citizen-diet": make(
    "senior citizen diet India, elderly nutrition Delhi NCR, sarcopenia diet, soft diet plan elderly, dysphagia diet India, senior protein needs",
    [
      "Senior nutrition needs a re-think. Protein needs rise (not fall), digestion slows, appetite drops and chewing or swallowing can become harder. Mera Mate's senior-focused dietitians build age-appropriate plans for sarcopenia, osteoporosis, constipation, dysphagia and diabetes in elderly patients.",
      "Plans prioritise protein adequacy (often the biggest gap), calcium and vitamin D, fibre and hydration, and texture modification for chewing or swallowing difficulty. Recipes use familiar Indian foods adapted for senior digestion and taste preferences.",
      "We coordinate with your geriatrician, physiotherapist and home caregivers for a joined-up plan. NRI children often book this service for parents in India — weekly written updates and a monthly video call with the dietitian are standard.",
    ],
    [
      { title: "Sarcopenia", body: "Seniors losing muscle mass and strength needing high-protein, exercise-paired nutrition." },
      { title: "Osteoporosis", body: "Patients on bone-protection therapy needing calcium, vitamin D and protein optimisation." },
      { title: "Dysphagia patients", body: "Seniors with swallowing difficulty needing IDDSI-graded texture-modified meals." },
      { title: "Diabetes in elderly", body: "Senior diabetics with multiple comorbidities needing gentle, sustainable plans." },
    ],
    [
      { title: "High-protein vegetarian", body: "Protein adequacy without meat — pulses, dairy, paneer, soy, eggs (where eaten)." },
      { title: "Calcium & vitamin D", body: "Bone-protection nutrients targeted alongside any supplements your doctor prescribes." },
      { title: "Texture modification", body: "IDDSI-graded soft, minced or pureed meals for chewing or swallowing difficulty." },
      { title: "Dehydration prevention", body: "Hydration strategy — seniors often don't feel thirst until significantly under-hydrated." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "My father's appetite has dropped — should I worry?", a: "Appetite reduction in seniors is common but warrants a check. We assess for under-nutrition, depression, medication side effects and dental/dysphagia issues — and build a high-density meal plan if intake is low." },
      { q: "Do you build soft / pureed diets?", a: "Yes — IDDSI-graded soft, minced and pureed meal plans using familiar Indian foods are a core part of our senior service, especially post-stroke and in advanced dementia." },
    ],
  ),

  // ───── NUTRITIONIST ─────
  "nutritionist/clinical-nutrition": make(
    "clinical nutritionist India, PCOS nutrition Delhi NCR, fatty liver diet, IBS nutrition India, hypothyroid diet plan, post illness nutrition",
    [
      "Clinical nutrition uses food as targeted therapy for specific conditions. Mera Mate's clinical nutritionists work with PCOS, hypothyroidism, fatty liver, IBS, post-illness recovery and similar conditions — designing plans that complement medical treatment rather than replace it.",
      "Sessions begin with a comprehensive intake — symptoms, medical history, recent labs and current eating patterns. Plans are condition-specific and Indian-meal based, with symptom tracking and fortnightly plan refreshes. Physician coordination is included on request.",
      "Most clients commit to a 3-month program. Meaningful symptom and lab improvements typically emerge by week 8–12 — but the deeper goal is sustainable change that lasts well beyond the engagement.",
    ],
    [
      { title: "PCOS women", body: "Insulin-resistant women managing cycles, weight, cravings and androgens through nutrition." },
      { title: "Fatty liver patients", body: "Adults with NAFLD wanting to reverse fatty liver through evidence-based dietary change." },
      { title: "IBS sufferers", body: "Patients with bloating, cramps, diarrhoea or constipation needing low-FODMAP guided care." },
      { title: "Hypothyroid patients", body: "Adults managing weight, energy and goitre symptoms alongside medication." },
    ],
    [
      { title: "Comprehensive intake", body: "Symptoms, medical history, current labs and eating patterns mapped before any plan is written." },
      { title: "Condition-specific plans", body: "Plans built for your condition — not generic templates with the diagnosis pasted on top." },
      { title: "Symptom tracking", body: "Weekly symptom log feeds plan refreshes — not a 'write-once' meal plan you outgrow." },
      { title: "Physician coordination", body: "Direct liaison with your endocrinologist, gastroenterologist or treating doctor on request." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "What's the difference between a clinical dietitian and a clinical nutritionist?", a: "Considerable overlap; dietitians (IDA-registered) typically lead in hospital-grade medical nutrition therapy (renal, cardiac, oncology). Our clinical nutritionists lead in PCOS, fatty liver, IBS, thyroid and lifestyle conditions. We'll match you to the right professional at booking." },
      { q: "Will this replace my medication?", a: "Rarely. Nutrition complements medical treatment — and sometimes allows your doctor to reduce or adjust medication over time. Decisions on medication are always made with your treating doctor." },
    ],
  ),

  "nutritionist/wellness-nutrition": make(
    "wellness nutritionist India, busy professional nutrition Delhi NCR, gut health nutrition, energy and sleep nutrition, mindful eating coach India, family wellness nutrition",
    [
      "Wellness nutrition is for healthy people who want to feel better — more energy, better sleep, calmer digestion, fewer cravings, sustainable weight. Mera Mate's wellness nutritionists coach working professionals, busy parents and anyone looking to upgrade everyday eating without diet culture or guilt.",
      "Sessions focus on workday meal planning, gut-friendly habits, sleep and energy nutrition, mindful eating practice and family-meal compatibility. Plans are Indian-meal based, realistic for hectic schedules, and judgement-free.",
      "No supplements pushed, no extreme protocols, no shame about the occasional samosa. The goal is durable change that fits real life — not a perfect 12-week reset that collapses on week 13.",
    ],
    [
      { title: "Working professionals", body: "Adults with demanding jobs needing nutrition that fits long days, meetings and travel." },
      { title: "Busy parents", body: "Parents juggling family meals, work and their own nutrition needing realistic structure." },
      { title: "Sleep & energy issues", body: "Adults with chronic low energy or poor sleep where nutrition is a key lever." },
      { title: "Stress eaters", body: "People who eat for emotional reasons and want mindful-eating strategies that actually work." },
    ],
    [
      { title: "Workday meal planning", body: "Lunchbox, meeting-snack and travel-day nutrition that fits a real Indian work schedule." },
      { title: "Gut, sleep & energy focus", body: "Eating patterns and nutrient targets specifically chosen to support these outcomes." },
      { title: "Mindful eating coaching", body: "Practical mindful-eating skills — not vague advice — built into weekly habits." },
      { title: "Family-meal compatible", body: "Your plan integrates with the family table; no separate dishes, no isolation." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "I'm not trying to lose weight — is wellness nutrition for me?", a: "Absolutely. Most wellness clients come for energy, sleep, gut health and habit change — not weight loss. Body composition often improves anyway, but it's not the focus." },
      { q: "Will you make me give up coffee?", a: "No. We work with your existing patterns and tweak — coffee timing, hydration, food pairing — rather than impose restrictions." },
    ],
  ),

  "nutritionist/therapeutic-nutrition": make(
    "therapeutic nutritionist India, anti inflammatory diet Delhi NCR, autoimmune nutrition, gut healing diet, oncology recovery nutrition, IBD nutrition India",
    [
      "Therapeutic nutrition uses targeted food strategies for inflammation, autoimmune conditions, gut healing and oncology recovery — alongside the patient's medical team. Mera Mate's therapeutic nutritionists build evidence-based protocols using Indian foods, never trendy elimination diets without rationale.",
      "Plans cover anti-inflammatory eating, structured elimination and re-introduction (for suspected food triggers), gut-healing meal sequences (specific carbohydrate, low-FODMAP staged), and oncology-recovery nutrition supporting treatment and rebuilding after.",
      "We coordinate with your gastroenterologist, rheumatologist, oncologist or treating doctor for shared care. Goals are measurable — symptom scores, inflammation markers, weight stability, energy — and reviewed every 4 weeks.",
    ],
    [
      { title: "Autoimmune patients", body: "Rheumatoid arthritis, lupus, Hashimoto's and similar conditions exploring anti-inflammatory nutrition." },
      { title: "Crohn's & UC patients", body: "IBD patients in remission or flare needing condition-specific nutrition alongside medical care." },
      { title: "Coeliac disease", body: "Newly diagnosed coeliac patients needing comprehensive gluten-free education and family planning." },
      { title: "Oncology recovery", body: "Patients during and after cancer treatment needing nutrition to support recovery and rebuild." },
    ],
    [
      { title: "Anti-inflammatory protocols", body: "Evidence-based anti-inflammatory eating using Indian foods — not generic Mediterranean templates." },
      { title: "Elimination & re-introduction", body: "Structured elimination diets and systematic re-introduction to identify true food triggers." },
      { title: "Gut-healing sequences", body: "Staged low-FODMAP, specific-carbohydrate or other evidence-based gut protocols where indicated." },
      { title: "Oncology coordination", body: "Direct liaison with your oncologist on intake, treatment phase and recovery nutrition." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Will an anti-inflammatory diet cure my autoimmune disease?", a: "No — and beware anyone who claims it will. Nutrition can meaningfully reduce symptoms and support medical treatment, but autoimmune conditions need medical management. We work alongside your specialist." },
      { q: "Is gluten really a problem if I don't have coeliac disease?", a: "For most people, no. We do structured elimination only when symptoms warrant it, and we re-introduce systematically. We don't recommend permanent restriction without evidence." },
    ],
  ),

  // ───── HOME NURSING ─────
  "home-nursing/icu-nursing": make(
    "ICU nursing at home India, home ventilator nursing Delhi NCR, critical care nurse home, tracheostomy nurse home India, post ICU step down nursing",
    [
      "ICU nursing at home brings hospital-grade critical care into your own room. Mera Mate's ICU-trained nurses (GNM/B.Sc with documented ICU experience) handle ventilator management, tracheostomy care, IV infusions and continuous monitoring — supported by 24×7 senior-nurse and physician on-call.",
      "Typical caseload: long-term home ventilation, post-ICU step-down, multi-organ recovery, severe COPD and ALS/MND patients. Nurses chart vitals continuously, manage equipment alarms and follow written escalation protocols to our medical lead and your treating intensivist.",
      "We coordinate the full home-ICU set-up — ventilator, suction, oxygen, monitor, hospital-grade bed — with vetted equipment partners. Most set-ups are operational within 24–48 hours of booking, including all consumables for the first month.",
    ],
    [
      { title: "Long-term ventilation", body: "Patients on invasive or non-invasive home ventilation needing continuous skilled nursing presence." },
      { title: "Post-ICU step-down", body: "Patients discharged on tracheostomy, oxygen or BiPAP who still need critical-care vigilance." },
      { title: "ALS / MND patients", body: "Advanced neurodegenerative patients on respiratory support needing skilled long-term care." },
      { title: "Severe COPD", body: "End-stage COPD patients on home oxygen or BiPAP needing skilled nursing oversight." },
    ],
    [
      { title: "Ventilator & BiPAP management", body: "Settings monitoring, circuit care, alarm response and weaning support per intensivist plan." },
      { title: "Tracheostomy & suctioning", body: "Sterile suctioning, inner-cannula change and stoma hygiene to a hospital standard." },
      { title: "IV infusion & medication", body: "IV antibiotics, inotrope titration where prescribed, and complex medication schedules." },
      { title: "24×7 physician on-call", body: "Senior nurse and physician escalation pathway available continuously." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can you set up the ventilator and equipment?", a: "Yes — full home-ICU set-up including ventilator, suction, oxygen concentrator, monitor and hospital-grade bed is coordinated with vetted equipment partners, typically operational within 24–48 hours." },
      { q: "Is the nurse alone or supported?", a: "Always supported. A senior nurse lead supervises the case, a physician is on call 24×7, and ambulance dispatch is one tap away if needed." },
    ],
  ),

  "home-nursing/injection-services": make(
    "injection at home India, IV antibiotics home Delhi NCR, insulin training nurse, vaccination at home India, iron sucrose infusion home, GLP-1 injection nurse",
    [
      "Skilled-nurse injection services at home — single doses or full courses — across IV, IM and subcutaneous routes. Mera Mate's GNM/B.Sc nurses are trained in aseptic technique, sharps disposal and patient counselling, with on-time delivery for time-sensitive courses.",
      "Common bookings: IV antibiotic courses (twice or thrice daily), vaccination clinics, insulin training for newly diagnosed diabetics, hormone injections, iron-sucrose infusions and GLP-1 medication training (semaglutide, tirzepatide).",
      "Scheduling is rota-based for course injections so the same nurse or one of two regular nurses delivers every dose — continuity matters for both patient comfort and safety. GST invoices and clinical notes are emailed after every visit.",
    ],
    [
      { title: "IV antibiotic courses", body: "Patients on 7–14 day IV antibiotic courses needing strict-timing twice or thrice daily home dosing." },
      { title: "Diabetics on insulin", body: "Newly diagnosed insulin users needing training in self-injection, rotation and storage." },
      { title: "Iron-deficiency anaemic patients", body: "Patients prescribed iron-sucrose or carboxymaltose infusions — done safely at home." },
      { title: "Vaccination at home", body: "Families wanting adult or paediatric vaccinations administered at home for convenience or recovery reasons." },
    ],
    [
      { title: "Aseptic technique", body: "Hand hygiene, skin prep, single-use sharps and biomedical waste compliance every visit." },
      { title: "Course scheduling", body: "Strict-timing scheduling with reminders so no IV antibiotic dose is missed." },
      { title: "Patient counselling", body: "Insulin and GLP-1 self-injection training including rotation, storage and side-effect management." },
      { title: "GST invoicing & notes", body: "Tax invoice and clinical notes emailed after every visit for insurance and records." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "Can you handle twice-daily IV antibiotics for 10 days?", a: "Yes — strict-timing IV antibiotic courses are routine. We schedule the same nurse or one of two regular nurses across the course for continuity and safety." },
      { q: "Will the nurse train my family on insulin?", a: "Yes — insulin and GLP-1 self-injection training is part of the visit. Most patients are confidently self-injecting within 2–3 supervised visits." },
    ],
  ),

  "home-nursing/dressing-wound-care": make(
    "wound care nurse India, dressing at home Delhi NCR, diabetic foot ulcer care, pressure sore nursing home, VAC dressing home, post op dressing nurse",
    [
      "Wound care at home is one of the most impactful interventions in home nursing — the difference between healing and a hospital readmission. Mera Mate's wound-care nurses are trained in sterile dressing, debridement support, diabetic-foot care, pressure-sore management and VAC dressing support.",
      "Every wound is photographed, measured and graded on the first visit. We build a written wound-care plan, share it with your treating doctor where helpful, and re-assess every 7 days for progress. Plans cover dressing selection, cleansing technique, pressure relief and infection watch.",
      "For complex wounds (grade III–IV pressure sores, diabetic foot ulcers, dehisced surgical wounds) we coordinate with a wound-care physician and arrange specialist dressings. Most diabetic foot ulcers benefit from a multi-disciplinary plan combining nursing, dietitian and podiatry input.",
    ],
    [
      { title: "Post-op wound patients", body: "Patients with surgical wounds needing scheduled sterile dressings and infection monitoring." },
      { title: "Diabetic foot ulcers", body: "Diabetic patients with foot ulcers needing skilled wound-care, offloading and infection control." },
      { title: "Pressure sore patients", body: "Bedridden patients with grade I–IV pressure sores needing structured wound management." },
      { title: "Chronic ulcers", body: "Venous or arterial leg ulcers and other non-healing wounds needing specialist care." },
    ],
    [
      { title: "Sterile dressing technique", body: "Hand hygiene, sterile field, evidence-based dressing selection and biomedical waste compliance." },
      { title: "Wound photography & measurement", body: "Every wound photographed and measured weekly to track healing objectively." },
      { title: "Diabetic foot specialist", body: "Skilled care including offloading advice, infection watch and podiatry coordination." },
      { title: "VAC dressing support", body: "Negative-pressure wound therapy set-up, monitoring and dressing changes at home." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "My father has a grade III pressure sore — can you help?", a: "Yes — grade III pressure sores need a structured plan combining 2-hourly turning by caregivers, specialist dressings, pressure-relief surfaces and protein-rich nutrition. We coordinate the whole package." },
      { q: "How often will the dressing need changing?", a: "Depends on the wound and dressing. Many modern dressings stay in place 3–5 days; some need daily change. We'll write a clear schedule on the first visit." },
    ],
  ),

  "home-nursing/catheter-care": make(
    "catheter care nurse India, Foley catheter change home Delhi NCR, suprapubic catheter nursing, urinary catheter insertion home, bladder wash nurse India",
    [
      "Urinary catheter care at home — insertion, change, removal, bladder wash and ongoing hygiene. Mera Mate's catheter-trained nurses handle Foley, suprapubic and intermittent catheterisation following NABH-aligned infection-prevention protocols.",
      "Common bookings: scheduled monthly Foley change, post-prostate surgery, urinary retention requiring intermittent self-catheterisation training, spinal-cord injury patients and long-term immobility. We follow strict aseptic technique with single-use sterile kits.",
      "Family training is built in where appropriate — many spinal-cord injury patients and their carers learn safe intermittent self-catheterisation under our supervision. For complex cases (recurrent UTIs, blocked catheters) we coordinate with your urologist.",
    ],
    [
      { title: "Post-prostate surgery", body: "Men post-TURP or radical prostatectomy needing catheter management and education." },
      { title: "Urinary retention", body: "Patients needing intermittent self-catheterisation training and ongoing support." },
      { title: "Spinal cord injury", body: "SCI patients on long-term intermittent or indwelling catheter management." },
      { title: "Long-term immobility", body: "Bedridden patients with indwelling catheters needing scheduled change and infection prevention." },
    ],
    [
      { title: "Foley insertion & change", body: "Sterile Foley catheter insertion and routine 4-week changes following NABH protocols." },
      { title: "Suprapubic catheter care", body: "Stoma hygiene, catheter change and infection monitoring for SPC patients." },
      { title: "Bladder wash", body: "Bladder irrigation for sediment, blocked catheter or recurrent UTI prophylaxis where prescribed." },
      { title: "Family training", body: "Safe intermittent self-catheterisation training for patients and their carers where appropriate." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How often should a Foley catheter be changed?", a: "Standard practice is every 4 weeks for silicone catheters, sooner if blocked or symptomatic. We'll set up a recurring booking so the change is never delayed." },
      { q: "Can you train my father to self-catheterise?", a: "Yes — intermittent self-catheterisation training (typically 2–3 supervised sessions) is part of our SCI and urinary retention service." },
    ],
  ),

  "home-nursing/postoperative-nursing": make(
    "post operative nursing India, post surgery home nurse Delhi NCR, drain management nurse, post op IV medication home, cardiac surgery home nursing",
    [
      "Skilled post-operative nursing turns hospital discharge into safe home recovery. Mera Mate deploys GNM/B.Sc nurses for the first critical week or two after major surgery — wound and drain care, IV medication, vital monitoring and direct coordination with your treating surgeon.",
      "Typical caseload: cardiac surgery, cancer surgery, major orthopaedic procedures, abdominal surgery, C-section with complications. Nurses cover 12-hour shifts day or night, with handover between shifts and a written daily report for family and surgeon.",
      "We coordinate the whole post-op care package — nursing, attendant cover, physio, dietitian — so families face one team rather than juggling vendors. Most cases taper from 24×7 nursing in the first week to scheduled visits as the patient stabilises.",
    ],
    [
      { title: "Cardiac surgery patients", body: "Post-CABG, valve replacement and complex angioplasty patients in the first 2 weeks home." },
      { title: "Cancer surgery patients", body: "Post-oncology surgery patients needing drain management, wound care and IV medication." },
      { title: "Joint replacement", body: "Post-knee or hip replacement patients needing IV antibiotics, wound watch and physio handover." },
      { title: "Abdominal surgery", body: "Post-laparotomy, hernia, bariatric or bowel resection patients in the early home phase." },
    ],
    [
      { title: "Drain & stoma management", body: "Skilled drain care, output measurement and stoma hygiene per surgeon's protocol." },
      { title: "IV medication", body: "IV antibiotics, analgesia and anti-emetics administered safely at home." },
      { title: "Wound & vital monitoring", body: "Sterile dressing assessment and continuous vitals monitoring with surgeon escalation." },
      { title: "Surgeon coordination", body: "Daily reports to your treating surgeon and tele-consult coordination as needed." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "When should we book the nurse — before or after discharge?", a: "Before. Most families book the nurse to arrive at the ward 2 hours before discharge so the handover happens with the hospital team present — no information gaps." },
      { q: "Can the nurse manage IV antibiotics?", a: "Yes — IV antibiotic administration is a core part of post-operative nursing. Schedules, dosing and aseptic technique are all handled to a hospital standard." },
    ],
  ),

  "home-nursing/ventilator-nursing": make(
    "ventilator nurse at home India, BiPAP nursing Delhi NCR, home ventilation nurse, ALS ventilator care, tracheostomy ventilator home India",
    [
      "Long-term ventilator nursing at home is one of the most demanding home-care specialisms. Mera Mate's ventilator nurses are critical-care trained with documented home-ventilation experience — comfortable with settings monitoring, airway suctioning, ABG handling and emergency response.",
      "Caseload includes long-term ventilation, post-tracheostomy patients, ALS/MND, severe COPD and post-polio respiratory failure. Nurses work 12-hour shifts in a 2-nurse rota for 24×7 cover, supported by a senior nurse lead and a physician on call.",
      "Equipment, consumables and emergency planning are coordinated end-to-end. We work with vetted ventilator partners (Philips, Resmed, Hamilton), maintain a backup ventilator on-site for invasive cases, and rehearse emergency protocols with the family in the first week.",
    ],
    [
      { title: "Long-term ventilation", body: "Patients on invasive home ventilation needing continuous skilled critical-care nursing." },
      { title: "ALS / MND patients", body: "Motor neurone disease patients on respiratory support across BiPAP and tracheostomy phases." },
      { title: "Post-tracheostomy", body: "Stable tracheostomy patients needing skilled airway and ventilator settings management." },
      { title: "Severe COPD", body: "End-stage COPD patients on home BiPAP or oxygen with skilled nursing oversight." },
    ],
    [
      { title: "Ventilator settings monitoring", body: "Continuous monitoring of pressure, volume and alarm trends per intensivist plan." },
      { title: "Airway suctioning", body: "Sterile suctioning, inner-cannula care and humidification management." },
      { title: "ABG handling", body: "Arterial blood gas sample collection and rapid escalation to physician for interpretation." },
      { title: "Emergency response", body: "Written emergency protocol including backup ventilator, manual bagging and ambulance dispatch." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "What if the ventilator fails?", a: "For invasive home ventilation we maintain a backup ventilator on-site, the nurse is trained in manual bagging, and an ambulance escalation pathway is rehearsed with the family in the first week." },
      { q: "Can you also arrange the ventilator?", a: "Yes — we coordinate ventilator, humidifier, suction unit and oxygen with vetted partners (Philips, Resmed, Hamilton) on rental or purchase terms." },
    ],
  ),

  "home-nursing/newborn-baby-care": make(
    "newborn nurse at home India, neonatal nurse Delhi NCR, newborn bathing nurse, lactation support nurse India, newborn jaundice phototherapy home, premature baby home care",
    [
      "Neonatal-trained nurses for the most precious first weeks at home. Mera Mate's newborn nurses handle bathing, cord care, feeding support, jaundice monitoring and mother lactation coaching — giving new parents calm, expert presence at the most overwhelming time.",
      "We support full-term newborns, premature babies on early home discharge, jaundice patients on home phototherapy, twins and multiples, and mothers recovering from C-section. Care is typically 12-hour shifts (day or night), often booked for the first 4–6 weeks.",
      "Lactation support is a major focus — latching technique, milk supply, expressing, formula support where needed and feeding routines. We work alongside your paediatrician and lactation consultant, never substituting medical advice but ensuring the daily practice is right.",
    ],
    [
      { title: "First-time parents", body: "New parents wanting expert presence and coaching through the overwhelming early weeks." },
      { title: "Premature babies", body: "Preterm infants on early home discharge needing skilled monitoring and feeding support." },
      { title: "Neonatal jaundice", body: "Babies on home phototherapy needing scheduled monitoring and feeding management." },
      { title: "Twins / multiples", body: "Parents of twins or triplets needing skilled support to manage two or three feeding schedules." },
    ],
    [
      { title: "Newborn bathing & cord care", body: "Safe bathing, cord-stump care and infection-watch from the day of homecoming." },
      { title: "Latching & feeding support", body: "Hands-on lactation coaching — latching, positioning, milk supply, expressing technique." },
      { title: "Jaundice & vitals monitoring", body: "Scheduled bilirubin monitoring during home phototherapy and routine vital signs." },
      { title: "Mother recovery support", body: "Post-partum mother care alongside newborn care — bath, perineal care, emotional support." },
    ],
    [
      FAQ_ARRIVAL,
      { q: "How early can you start newborn care?", a: "From day of discharge from hospital — many families book us to arrive at home as the family returns from the maternity ward." },
      { q: "Do you provide overnight cover for newborns?", a: "Yes — overnight newborn nurses (12-hour night shifts) are one of our most-requested bookings, especially for first-time parents and twin families." },
    ],
  ),
};
