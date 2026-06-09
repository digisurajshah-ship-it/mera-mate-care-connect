// Warm "concierge hospitality" stock photography for MERA MATE.
// Stable Unsplash CDN URLs. Aesthetic: welcoming hands, warm interiors,
// attentive caregivers — hotel-concierge feel applied to home healthcare.

const u = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BANNERS = {
  home: u("1576091160399-112ba8d25d1d"),         // caregiver holding senior's hand — warm
  about: u("1559757175-08c0db8cf6d8"),           // caregiver smiling with senior
  contact: u("1556742044-3c52d6e88c62"),         // concierge welcome desk vibe
  services: u("1576765608535-5f04d1e3f289"),     // attentive caregiver at home
  pricing: u("1556761175-4b46a572b786"),         // warm hands / care
  howItWorks: u("1558960214-f4283a743867"),      // calm interior, hospitality
  faq: u("1573497620053-ea5300f94f21"),          // gentle conversation
  book: u("1583912267550-d6c2ac3196c0"),         // tablet booking, warm tones
  track: u("1556909114-f6e7ad7d3136"),           // soft map / journey
  availability: u("1455587734955-081b22074882"), // warm city skyline at dusk
  joinProvider: u("1559839734-2b71ea197ec2"),    // nurse in soft light
  privacy: u("1582719478250-c89cae4dc85b"),      // calm warm interior
  terms: u("1521791055366-0d553872125f"),        // soft document/handshake feel
  // Service-specific banners (slug → image)
  service: {
    physiotherapy: u("1559757148-5c350d0d3c56"),
    dietitian: u("1490645935967-10de6ba17061"),
    nutritionist: u("1498837167922-ddd27525d352"),
    caregiver: u("1576765608535-5f04d1e3f289"),
    "home-nursing": u("1631815587646-b85a1bb027e1"),
    // legacy fallbacks
    "patient-attendant": u("1612531386530-97286d97c2d2"),
    "elder-care": u("1573497019940-1c28c88b4f3e"),
    "elder-care-specialist": u("1573497019940-1c28c88b4f3e"),
  } as Record<string, string>,
  // Subcategory banners (service/sub-slug → image)
  sub: {
    // CAREGIVER
    "caregiver/elderly-care": u("1576091160550-2173dba999ef"),
    "caregiver/bedridden-patient-care": u("1581594693702-fbdc51b2763b"),
    "caregiver/post-surgery-care": u("1612531386530-97286d97c2d2"),
    "caregiver/icu-trained-attendant": u("1631815587646-b85a1bb027e1"),
    "caregiver/dementia-care": u("1573497019940-1c28c88b4f3e"),
    "caregiver/night-shift-caregiver": u("1559757175-08c0db8cf6d8"),
    "caregiver/child-caregiver": u("1607103058027-4c5b13a83476"),
    "caregiver/female-caregiver": u("1576765608535-5f04d1e3f289"),
    "caregiver/male-caregiver": u("1576091160399-112ba8d25d1d"),
    // PHYSIOTHERAPY
    "physiotherapy/neuro-physiotherapy": u("1612531048118-826c3c1d171a"),
    "physiotherapy/sports-physiotherapy": u("1599058917212-d750089bc07e"),
    "physiotherapy/ortho-physiotherapy": u("1559757148-5c350d0d3c56"),
    "physiotherapy/pediatric-physiotherapy": u("1607103058027-4c5b13a83476"),
    "physiotherapy/geriatric-physiotherapy": u("1573497019940-1c28c88b4f3e"),
    "physiotherapy/post-surgery-rehab": u("1581595220892-b0739db3ba8c"),
    "physiotherapy/home-exercise-therapy": u("1571019613454-1cb2f99b2d8b"),
    // DIETITIAN
    "dietitian/weight-loss-diet": u("1490645935967-10de6ba17061"),
    "dietitian/diabetes-diet": u("1505576399279-565b52d4ac71"),
    "dietitian/cardiac-diet": u("1467453678174-768ec283a940"),
    "dietitian/pregnancy-diet": u("1519791883288-dc8bd696e667"),
    "dietitian/child-nutrition": u("1607103058027-4c5b13a83476"),
    "dietitian/senior-citizen-diet": u("1498837167922-ddd27525d352"),
    // NUTRITIONIST
    "nutritionist/clinical-nutrition": u("1505576399279-565b52d4ac71"),
    "nutritionist/sports-nutrition": u("1490645935967-10de6ba17061"),
    "nutritionist/wellness-nutrition": u("1498837167922-ddd27525d352"),
    "nutritionist/therapeutic-nutrition": u("1467453678174-768ec283a940"),
    // HOME NURSING
    "home-nursing/icu-nursing": u("1631815587646-b85a1bb027e1"),
    "home-nursing/injection-services": u("1584467735815-f778f274e296"),
    "home-nursing/dressing-wound-care": u("1581594693702-fbdc51b2763b"),
    "home-nursing/catheter-care": u("1612531386530-97286d97c2d2"),
    "home-nursing/postoperative-nursing": u("1559757175-08c0db8cf6d8"),
    "home-nursing/ventilator-nursing": u("1631815587646-b85a1bb027e1"),
    "home-nursing/newborn-baby-care": u("1519689680058-324335c77eba"),
  } as Record<string, string>,
  // Inline / showcase imagery — same warm hospitality language
  showcase: {
    physio: u("1559757148-5c350d0d3c56", 1400),
    dietitian: u("1490645935967-10de6ba17061", 1400),
    attendant: u("1612531386530-97286d97c2d2", 1400),
    elder: u("1576765608535-5f04d1e3f289", 1400),
    caregiver: u("1576091160399-112ba8d25d1d", 1800),
    appPhone: u("1556761175-4b46a572b786", 1200),
    mumbai: u("1570168007204-dfb528c6958f", 2000),
    team: u("1559757175-08c0db8cf6d8", 2000),
  },
};
