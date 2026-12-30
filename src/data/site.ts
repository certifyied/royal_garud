export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  division: string;
  category: string;
  duration: string;
  mode: string;
  fee_amount?: number | null;
  fee_display?: string | null;
  summary: string;
  highlights: string[];
  is_featured: boolean;
}

export interface JobNotificationItem {
  id: string;
  title: string;
  employer_or_division: string;
  location: string;
  employment_type: string;
  category: string;
  summary: string;
  requirements: string[];
  application_deadline?: string | null;
  is_featured: boolean;
}

export interface MarqueeNotification {
  id: string;
  title: string;
  message: string;
  badge: string;
  link_url: string;
}

export interface TestimonialItem {
  id: string;
  author_name: string;
  role_or_batch: string;
  quote: string;
  division: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image_url: string;
  caption: string;
}

export const brand = {
  legalName: "Royal Garud Aviation Ventures Pvt. Ltd.",
  shortName: "Royal Garud",
  tagline: "Precision That Rises Above.",
  frenchTagline: "L’excellence prend son envol.",
  frenchMeaning: "Excellence takes flight.",
  philosophyQuote:
    "Greatness lies not merely in the heights we aspire to reach, but in the opportunities we create for others to rise.",
  vision:
    "To emerge as a distinguished global enterprise bridging education, aviation and industry, creating pathways to excellence through innovation, international collaboration and the transformative potential of human talent.",
  mission:
    "Our mission is to cultivate talent, connect industries and create meaningful opportunities through world-class training, strategic partnerships and industry-driven solutions.",
  nameElements: [
    {
      word: "ROYAL",
      meaning: "Prestige & Aspiration",
      description:
        "Distinction, professionalism, excellence and aspiration — establishing an identity committed to high standards across every sphere of our operations.",
    },
    {
      word: "GARUD",
      meaning: "Strength & Heritage",
      description:
        "Inspired by Garuda, the celestial eagle of Indian tradition — symbolising strength, vision, courage and the ability to rise beyond boundaries.",
    },
    {
      word: "AVIATION VENTURES",
      meaning: "Opportunity & Expansion",
      description:
        "The flexibility to operate across multiple verticals — extending beyond education and training into recruitment, workforce development, institutional partnerships and allied aviation solutions.",
    },
  ],
  principles: [
    {
      title: "Heritage",
      description: "The strength, symbolism and cultural significance of Garud.",
    },
    {
      title: "Precision",
      description: "The discipline, professionalism and standards associated with aviation.",
    },
    {
      title: "Global Outlook",
      description:
        "Openness to international partnerships, cross-industry collaboration and opportunities beyond geographical boundaries.",
    },
    {
      title: "Human Potential",
      description:
        "Our belief in developing talent, creating opportunities and enabling individuals and organisations to achieve greater possibilities.",
    },
  ],
  coreValues: [
    {
      title: "Excellence",
      description:
        "We pursue exceptional standards in every service, programme and professional engagement.",
    },
    {
      title: "Integrity",
      description:
        "We uphold honesty, accountability and transparency in our commitments and conduct.",
    },
    {
      title: "Global Collaboration",
      description:
        "We value meaningful partnerships that connect institutions, industries, expertise and opportunities across borders.",
    },
    {
      title: "Human Potential",
      description: "We believe in recognising, nurturing and empowering individual talent.",
    },
    {
      title: "Innovation",
      description:
        "We embrace progressive thinking and adaptable solutions to meet evolving industry requirements.",
    },
    {
      title: "Trust",
      description:
        "We build lasting relationships through reliability, consistency and a commitment to delivering on our promises.",
    },
  ],
};

export const divisions = [
  {
    id: "academy",
    name: "Royal Garud Aviation Academy",
    shortName: "Aviation Academy",
    category: "Education & Training Vertical",
    description:
      "Dedicated to developing aspiring aviation professionals through practical, structured and career-oriented training programmes that bridge academic learning and industry expectations.",
    features: [
      "Cabin Crew Preparation",
      "Airport Ground Operations & Passenger Services",
      "Aviation Grooming, Presentation & Interview Preparation",
      "Air Cargo & Ramp Operations Fundamentals",
      "Aviation Customer Service",
      "Corporate Training & Professional Refresher Programmes",
    ],
    next: "/courses",
    action: "Explore courses",
  },
  {
    id: "placement",
    name: "Royal Garud Aviation Placement Cell",
    shortName: "Placement Cell",
    category: "Talent Acquisition & Workforce Vertical",
    description:
      "Connecting qualified professionals with relevant employment opportunities across airlines, airport service providers and aviation organisations across India and select international markets.",
    features: [
      "Cabin Crew Recruitment Coordination",
      "Airport Passenger Service & Ground Operations Personnel",
      "Ramp & Cargo Personnel",
      "Aviation Customer Service Executives",
      "Qualified Aircraft Maintenance Professionals",
      "International Aviation Manpower Recruitment",
    ],
    next: "/careers",
    action: "Explore career support",
  },
  {
    id: "solutions",
    name: "Royal Garud Aviation Solutions",
    shortName: "Aviation Solutions",
    category: "Institutional Partnerships & Development",
    description:
      "College Partnerships, Skill Development, Career Readiness and Recruitment — introducing structured, career-oriented programmes for higher education institutions.",
    features: [
      "Arts & Science Colleges",
      "Commerce & Management Institutions",
      "Engineering Colleges",
      "Universities & Higher Education Institutions",
      "Corporate Readiness & Aviation Career Development",
    ],
    next: "/partnerships",
    action: "Explore partnerships",
  },
] as const;

export const coursesData: CourseItem[] = [
  {
    id: "cabin-crew-preparation",
    slug: "cabin-crew-preparation",
    title: "Cabin Crew Preparation",
    division: "Royal Garud Aviation Academy",
    category: "In-Flight & Cabin Service",
    duration: "Structured Programme",
    mode: "Classroom & Practical",
    fee_display: "Enquire for Batch Fee",
    summary:
      "Comprehensive preparation for aspiring cabin crew covering in-flight service standards, safety awareness, passenger care and airline assessment readiness.",
    highlights: [
      "In-flight hospitality & service protocols",
      "Passenger safety & emergency readiness orientation",
      "Airline interview & group discussion coaching",
    ],
    is_featured: true,
  },
  {
    id: "airport-ground-operations",
    slug: "airport-ground-operations",
    title: "Airport Ground Operations & Passenger Services",
    division: "Royal Garud Aviation Academy",
    category: "Airport Operations",
    duration: "Structured Programme",
    mode: "Classroom & Practical",
    fee_display: "Enquire for Batch Fee",
    summary:
      "Practical competencies across check-in procedures, boarding gate coordination, baggage handling workflows and passenger terminal operations.",
    highlights: [
      "Terminal passenger journey & check-in standards",
      "Gate coordination & turnaround awareness",
      "Operational communication in airport environments",
    ],
    is_featured: true,
  },
  {
    id: "aviation-grooming-interview",
    slug: "aviation-grooming-interview",
    title: "Aviation Grooming, Presentation & Interview Preparation",
    division: "Royal Garud Aviation Academy",
    category: "Career Readiness",
    duration: "Intensive Module",
    mode: "Workshop & Coaching",
    fee_display: "Enquire for Batch Fee",
    summary:
      "Refining executive presence, aviation grooming standards, spoken clarity and confidence for airline and airport selection panels.",
    highlights: [
      "Airline grooming & uniform etiquette",
      "Mock interviews with structured feedback",
      "Voice modulation & professional body language",
    ],
    is_featured: true,
  },
  {
    id: "air-cargo-ramp-operations",
    slug: "air-cargo-ramp-operations",
    title: "Air Cargo & Ramp Operations Fundamentals",
    division: "Royal Garud Aviation Academy",
    category: "Cargo & Ramp",
    duration: "Structured Programme",
    mode: "Classroom & Practical",
    fee_display: "Enquire for Batch Fee",
    summary:
      "Core operational understanding of air cargo documentation, ramp safety discipline, load coordination and ground handling fundamentals.",
    highlights: [
      "Air cargo workflows & documentation basics",
      "Airside ramp safety awareness",
      "Ground support coordination fundamentals",
    ],
    is_featured: false,
  },
  {
    id: "aviation-customer-service",
    slug: "aviation-customer-service",
    title: "Aviation Customer Service",
    division: "Royal Garud Aviation Academy",
    category: "Hospitality & Service",
    duration: "Structured Programme",
    mode: "Classroom & Practical",
    fee_display: "Enquire for Batch Fee",
    summary:
      "Service-excellence training tailored for passenger-facing airport lounges, airline ticketing desks and hospitality-driven aviation roles.",
    highlights: [
      "Service recovery & passenger empathy",
      "Cross-cultural hospitality standards",
      "Frontline communication etiquette",
    ],
    is_featured: false,
  },
  {
    id: "corporate-training-refresher",
    slug: "corporate-training-refresher",
    title: "Corporate Training & Professional Refresher Programmes",
    division: "Royal Garud Aviation Academy",
    category: "Corporate & Institutional",
    duration: "Custom Schedule",
    mode: "On-Campus / Corporate",
    fee_display: "Custom Institutional Quote",
    summary:
      "Tailored refresher and corporate readiness modules designed for aviation teams, partner colleges and institutional cohorts.",
    highlights: [
      "Customised curriculum aligned to partner goals",
      "Workplace readiness & professional discipline",
      "Delivered for institutions & corporate teams",
    ],
    is_featured: false,
  },
];

export const jobNotificationsData: JobNotificationItem[] = [
  {
    id: "job-cabin-crew-coord",
    title: "Cabin Crew Recruitment Coordination",
    employer_or_division: "Royal Garud Aviation Placement Cell",
    location: "Pan India",
    employment_type: "Placement Coordination",
    category: "Cabin Crew",
    summary:
      "Ongoing candidate profiling and readiness coordination for domestic and international airline cabin crew recruitment drives.",
    requirements: [
      "Strong interpersonal & service orientation",
      "Professional grooming & communication clarity",
      "Readiness for pan-India relocation",
    ],
    is_featured: true,
  },
  {
    id: "job-passenger-service",
    title: "Airport Passenger Service Professionals",
    employer_or_division: "Royal Garud Aviation Placement Cell",
    location: "Major Indian Airports",
    employment_type: "Full-time Coordination",
    category: "Passenger Services",
    summary:
      "Connecting trained customer service and ground operations candidates with airport passenger handling and terminal service roles.",
    requirements: [
      "Customer-first mindset & situational composure",
      "Familiarity with airport passenger workflows",
      "Shift flexibility for 24/7 airport operations",
    ],
    is_featured: true,
  },
  {
    id: "job-ground-ramp-cargo",
    title: "Ground Operations, Ramp & Cargo Personnel",
    employer_or_division: "Royal Garud Aviation Placement Cell",
    location: "Pan India",
    employment_type: "Full-time Coordination",
    category: "Ground & Cargo",
    summary:
      "Workforce sourcing support for airport ground handling agencies, air cargo terminals and ramp coordination teams.",
    requirements: [
      "Discipline toward airside safety procedures",
      "Team coordination in time-critical turnarounds",
      "Operational readiness",
    ],
    is_featured: true,
  },
  {
    id: "job-aircraft-maintenance",
    title: "Qualified Aircraft Maintenance Professionals",
    employer_or_division: "Royal Garud Aviation Placement Cell",
    location: "India & Select International Markets",
    employment_type: "Specialist Sourcing",
    category: "Engineering & Maintenance",
    summary:
      "Targeted recruitment coordination for qualified aircraft maintenance professionals, including international opportunities subject to applicable authorisations and employer requirements.",
    requirements: [
      "Relevant aviation maintenance qualifications",
      "Regulatory compliance & documentation accuracy",
      "Employer-specific technical clearances",
    ],
    is_featured: false,
  },
];

export const marqueeUpdatesData: MarqueeNotification[] = [
  {
    id: "notif-1",
    badge: "ACADEMY",
    title: "New Training Cohorts",
    message:
      "Enquiries open for Cabin Crew Preparation, Airport Ground Operations & Passenger Services.",
    link_url: "/courses",
  },
  {
    id: "notif-2",
    badge: "PLACEMENT CELL",
    title: "Pan-India & International Coordination",
    message:
      "Candidate profiling active for Cabin Crew, Ground Operations, Ramp & Cargo and Maintenance roles.",
    link_url: "/careers",
  },
  {
    id: "notif-3",
    badge: "SOLUTIONS",
    title: "Institutional Partnerships",
    message:
      "Collaborating with Arts & Science, Commerce, Management, Engineering Colleges & Universities.",
    link_url: "/partnerships",
  },
  {
    id: "notif-4",
    badge: "SPIRIT OF GARUD",
    title: "L’excellence prend son envol",
    message: "Precision That Rises Above — One Parent Identity. Three Strategic Divisions.",
    link_url: "/about",
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    author_name: "Aviation Academy Cohort",
    role_or_batch: "Cabin Crew & Service Readiness",
    quote:
      "The emphasis on discipline, grooming and real interview composure bridged the gap between classroom theory and airline expectations.",
    division: "Royal Garud Aviation Academy",
  },
  {
    id: "test-2",
    author_name: "Partner Institution",
    role_or_batch: "Higher Education Collaboration",
    quote:
      "Royal Garud Aviation Solutions brought structured career readiness directly to our campus, giving students clear pathways into aviation and hospitality.",
    division: "Royal Garud Aviation Solutions",
  },
  {
    id: "test-3",
    author_name: "Workforce Partner",
    role_or_batch: "Ground & Passenger Services",
    quote:
      "Candidates coordinated through the Placement Cell arrive understanding professional standards, service etiquette and airport operational discipline.",
    division: "Royal Garud Aviation Placement Cell",
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Precision That Rises Above",
    category: "Corporate Identity",
    image_url: "/aviation/hero.webp",
    caption: "Royal Garud Aviation Ventures Pvt. Ltd. — bridging education, aviation and industry.",
  },
  {
    id: "gal-2",
    title: "Cabin Crew & Service Excellence",
    category: "Aviation Academy",
    image_url: "/aviation/academy.webp",
    caption: "Practical preparation for cabin service, grooming and passenger care standards.",
  },
  {
    id: "gal-3",
    title: "Airport & Workforce Readiness",
    category: "Placement Cell",
    image_url: "/aviation/placement.webp",
    caption: "Connecting prepared aviation talent with airlines and airport service providers.",
  },
  {
    id: "gal-4",
    title: "Institutional & Corporate Partnerships",
    category: "Aviation Solutions",
    image_url: "/aviation/solutions.webp",
    caption: "Strategic collaborations with colleges, universities and industry organisations.",
  },
];

export const info = {
  "/about": {
    label: "About Us",
    title: "Precision That Rises Above.",
    intro:
      "Royal Garud Aviation Ventures Pvt. Ltd. is envisioned as a parent organisation connecting education, talent and industry under one unified corporate identity.",
    topics: [
      [
        "Our Vision",
        brand.vision,
      ],
      [
        "Our Mission",
        brand.mission,
      ],
      [
        "Our Philosophy",
        `“${brand.philosophyQuote}” Excellence is built through discipline, strengthened by integrity and realised through collaboration.`,
      ],
    ],
    cta: "/divisions",
    action: "Explore our divisions",
  },
  "/courses": {
    label: "Courses & Training",
    title: "Royal Garud Aviation Academy.",
    intro:
      "Practical, structured and career-oriented training programmes designed to bridge academic learning and the expectations of the aviation environment.",
    topics: [
      [
        "Cabin Crew & Customer Service",
        "Cabin crew preparation, aviation grooming, professional presentation, interview preparation and aviation customer service.",
      ],
      [
        "Airport Ground & Cargo Operations",
        "Airport ground operations, passenger services, air cargo workflows and ramp operations fundamentals.",
      ],
      [
        "Corporate & Refresher Training",
        "Structured corporate training and professional refresher programmes tailored to industry and institutional requirements.",
      ],
    ],
    cta: "/contact?type=student",
    action: "Enquire about training",
  },
  "/careers": {
    label: "Job Notifications & Careers",
    title: "Royal Garud Aviation Placement Cell.",
    intro:
      "Connecting qualified professionals with relevant employment opportunities across airlines, airport service providers and aviation organisations across India and select international markets.",
    topics: [
      [
        "For Candidates",
        "Explore active recruitment coordination segments across cabin crew, passenger service, ground operations, ramp & cargo and aircraft maintenance.",
      ],
      [
        "For Employers",
        "Partner with our Placement Cell for structured recruitment coordination and workforce sourcing aligned to operational standards.",
      ],
      [
        "Authorisation & Scope",
        "Pan-India recruitment coordination with international aviation manpower recruitment subject to applicable authorisations and employer requirements.",
      ],
    ],
    cta: "/contact?type=job-seeker",
    action: "Submit a career enquiry",
  },
  "/partnerships": {
    label: "Institutional Partnerships",
    title: "Royal Garud Aviation Solutions.",
    intro:
      "College Partnerships | Skill Development | Career Readiness | Recruitment — positioning Royal Garud as a Corporate Readiness and Aviation Career Development Partner.",
    topics: [
      [
        "Colleges & Universities",
        "Strategic collaborations with Arts & Science, Commerce, Management, Engineering Colleges and Universities.",
      ],
      [
        "Corporate Readiness",
        "Structured, career-oriented programmes that complement academic learning and prepare students for the professional world.",
      ],
      [
        "End-to-End Integration",
        "Connecting campus skill development and career readiness directly to our Academy and Placement Cell ecosystem.",
      ],
    ],
    cta: "/contact?type=institution",
    action: "Discuss a partnership",
  },
  "/privacy": {
    label: "Privacy Policy",
    title: "Data Protection & Privacy",
    intro:
      "Royal Garud Aviation Ventures Pvt. Ltd. respects your privacy and handles enquiry and subscriber information responsibly.",
    topics: [
      [
        "Information We Collect",
        "We collect only the contact details, programme interests and messages you voluntarily submit through our enquiry or subscriber forms.",
      ],
      [
        "How We Use Information",
        "Submitted details are used solely to respond to your course, career, employer or institutional partnership enquiries and to share requested updates.",
      ],
      [
        "Data Security",
        "Form submissions are protected by anti-spam measures and stored securely via Supabase when configured.",
      ],
    ],
    cta: "/contact",
    action: "Contact us",
  },
  "/terms": {
    label: "Terms & Conditions",
    title: "Terms of Platform Use",
    intro:
      "Information on this platform is provided for corporate, educational and career guidance by Royal Garud Aviation Ventures Pvt. Ltd.",
    topics: [
      [
        "Enquiries & Admissions",
        "Submitting an enquiry or career notification interest does not constitute an automatic offer of admission, employment or partnership.",
      ],
      [
        "Recruitment Scope",
        "International aviation manpower recruitment and placements remain subject to applicable regulatory authorisations and employer requirements.",
      ],
      [
        "Intellectual Property",
        "All Royal Garud brand signatures, division names and content remain the property of Royal Garud Aviation Ventures Pvt. Ltd.",
      ],
    ],
    cta: "/contact",
    action: "Contact us",
  },
  "/refund-policy": {
    label: "Refund & Cancellation Policy",
    title: "Refund & Cancellation Procedures",
    intro:
      "Clear and transparent refund and cancellation terms applicable to training enrolments and institutional programmes.",
    topics: [
      [
        "Enquiry & Registration",
        "No online payment is processed on this website. All programme fees and payment schedules are confirmed directly in writing prior to enrolment.",
      ],
      [
        "Cancellation Requests",
        "Cancellation or deferment requests must be submitted in writing to Royal Garud Aviation Ventures Pvt. Ltd. prior to batch commencement.",
      ],
      [
        "Refund Eligibility",
        "Approved refunds, where applicable under the signed enrolment agreement, are processed to the original payment source within standard banking timelines.",
      ],
    ],
    cta: "/contact",
    action: "Contact admissions",
  },
  "/delivery-policy": {
    label: "Delivery Policy",
    title: "Service & Programme Delivery",
    intro:
      "Applicable service delivery terms for training programmes, placement coordination and institutional partnerships.",
    topics: [
      [
        "Training Programmes",
        "Courses are delivered through scheduled classroom, practical workshop or institutional on-campus sessions as communicated in your batch schedule.",
      ],
      [
        "Placement Coordination",
        "Career notifications and recruitment coordination services are delivered digitally and through scheduled assessment drives.",
      ],
      [
        "Institutional Solutions",
        "College partnerships and corporate readiness modules are delivered according to mutually agreed academic calendars and statements of work.",
      ],
    ],
    cta: "/contact",
    action: "Contact us",
  },
};

export const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Divisions", "/divisions"],
  ["Courses", "/courses"],
  ["Careers", "/careers"],
  ["Gallery", "/gallery"],
];

export const divisionPath = (id: string) =>
  (
    {
      academy: "/aviation-academy",
      placement: "/placement-cell",
      solutions: "/aviation-solutions",
    } as Record<string, string>
  )[id] ?? "/divisions";

export const audiences = [
  {
    id: "student",
    name: "Students",
    title: "Student enquiry",
    field: "Training interest",
    choices: [
      "Cabin Crew Preparation",
      "Airport Ground Operations & Passenger Services",
      "Aviation Grooming & Interview Preparation",
      "Air Cargo & Ramp Operations Fundamentals",
      "Aviation Customer Service",
      "Corporate Training & Refresher Programmes",
    ],
    help: "Tell us which Aviation Academy programme you’re interested in and what you’d like to know.",
  },
  {
    id: "job-seeker",
    name: "Job seekers",
    title: "Job seeker enquiry",
    field: "Career interest",
    choices: [
      "Cabin Crew Recruitment Coordination",
      "Airport Passenger Service Professionals",
      "Ground Operations / Ramp & Cargo Personnel",
      "Aviation Customer Service Executives",
      "Qualified Aircraft Maintenance Professionals",
      "International Aviation Manpower Recruitment",
    ],
    help: "Tell us about your qualifications and the aviation roles you are targeting.",
  },
  {
    id: "employer",
    name: "Employers",
    title: "Employer enquiry",
    field: "Workforce need",
    choices: [
      "Cabin Crew & Customer Service Sourcing",
      "Airport Ground & Passenger Operations",
      "Ramp & Cargo Workforce",
      "Aircraft Maintenance Recruitment",
      "International Manpower Coordination",
    ],
    help: "Share the roles, volume and timelines your organisation needs to support.",
  },
  {
    id: "institution",
    name: "Institutions",
    title: "Institutional enquiry",
    field: "Partnership interest",
    choices: [
      "Arts & Science / Commerce College Partnership",
      "Management Institution Collaboration",
      "Engineering College / University Programme",
      "Corporate Readiness & Career Development",
    ],
    help: "Tell us about your institution and how we can collaborate on career readiness.",
  },
];

export type Division = (typeof divisions)[number];
export type Audience = (typeof audiences)[number];
export type InfoPath = keyof typeof info;
