export const divisions = [
  {
    id: "academy",
    name: "Aviation Academy",
    category: "Education & Training",
    description:
      "Professional aviation training and career preparation to help aspiring talent take the next step with confidence.",
    features: [
      "Cabin crew & passenger service",
      "Airport ground operations",
      "Professional communication",
    ],
    next: "/courses",
    action: "Explore courses",
  },
  {
    id: "placement",
    name: "Placement Cell",
    category: "Recruitment & Workforce",
    description:
      "Recruitment coordination, talent acquisition and workforce solutions connecting skilled professionals with industry needs.",
    features: ["Candidate readiness", "Recruitment coordination", "Employer workforce support"],
    next: "/careers",
    action: "Explore career support",
  },
  {
    id: "solutions",
    name: "Aviation Solutions",
    category: "Partnerships & Development",
    description:
      "Institutional partnerships, corporate readiness and professional development designed around shared goals.",
    features: [
      "Institutional collaboration",
      "Corporate readiness programmes",
      "Professional development",
    ],
    next: "/partnerships",
    action: "Explore partnerships",
  },
] as const;

export const info = {
  "/about": {
    label: "About Us",
    title: "Built for a higher standard.",
    intro:
      "Royal Garud Aviation Ventures Pvt. Ltd. brings education, recruitment and institutional collaboration together under one aviation-focused corporate identity.",
    topics: [
      [
        "Our vision",
        "To build credible pathways into aviation and help individuals and institutions participate confidently in a global industry.",
      ],
      [
        "Our mission",
        "To connect professional training, workforce readiness and institutional collaboration through practical, industry-aligned programmes.",
      ],
      [
        "Our philosophy",
        "Precision is a discipline. We bring preparation, care and accountability to the work we do with every learner, employer and partner.",
      ],
    ],
    cta: "/divisions",
    action: "Meet our divisions",
  },
  "/courses": {
    label: "Courses & Training",
    title: "Prepare for a career in aviation.",
    intro:
      "Explore training areas focused on the practical skills, professional standards and service mindset expected across the aviation industry.",
    topics: [
      [
        "Cabin crew & passenger service",
        "Explore cabin service fundamentals, passenger care, professional presentation and communication.",
      ],
      [
        "Airport ground operations",
        "Learn about the passenger journey, airport ground services and coordination in fast-moving airport environments.",
      ],
      [
        "Professional communication",
        "Develop interview confidence, workplace communication and service etiquette for aviation-facing roles.",
      ],
    ],
    cta: "/contact?type=student",
    action: "Ask about training",
  },
  "/careers": {
    label: "Careers",
    title: "Take your next step in aviation.",
    intro:
      "Connect with the Placement Cell for guidance on career readiness, recruitment coordination and employer enquiries.",
    topics: [
      [
        "For job seekers",
        "Tell us about your background, aviation interests and the kind of role you are preparing for.",
      ],
      [
        "For employers",
        "Share the skills, role requirements and timelines your organisation needs to support.",
      ],
      [
        "What to expect",
        "Recruitment support is not a guarantee of employment. No current vacancies are listed on this site.",
      ],
    ],
    cta: "/contact?type=job-seeker",
    action: "Make a career enquiry",
  },
  "/partnerships": {
    label: "Institutional Partnerships",
    title: "Build aviation capability together.",
    intro:
      "We welcome conversations with educational institutions and industry partners looking to develop skills and professional readiness.",
    topics: [
      [
        "Academic collaboration",
        "Explore how aviation-focused modules, industry exposure and career preparation could complement existing programmes.",
      ],
      [
        "Corporate readiness",
        "Discuss professional development shaped around your teams, operational environment and service expectations.",
      ],
      [
        "Programme development",
        "Define your audience, outcomes and delivery needs together before agreeing a scope of work.",
      ],
    ],
    cta: "/contact?type=institution",
    action: "Discuss a partnership",
  },
  "/privacy": {
    label: "Privacy Policy",
    title: "Privacy on this site",
    intro:
      "The enquiry forms on this site are previews. They do not send your details or store them on a server.",
    topics: [
      [
        "Enquiry details",
        "Information entered in a preview form remains in the current page and is cleared when you leave or refresh it. Do not enter sensitive personal information.",
      ],
    ],
    cta: "/contact",
    action: "Back to contact",
  },
  "/terms": {
    label: "Terms & Conditions",
    title: "Terms of website use",
    intro:
      "Site information is provided for general guidance and does not constitute an offer of admission, employment or partnership.",
    topics: [
      [
        "Enquiries and availability",
        "Submitting a form preview does not create a booking, application or agreement. Programme availability and terms should be confirmed directly with the company.",
      ],
    ],
    cta: "/contact",
    action: "Back to contact",
  },
};

export const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Divisions", "/divisions"],
  ["Courses & Training", "/courses"],
  ["Careers", "/careers"],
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
      "Cabin crew & passenger service",
      "Airport ground operations",
      "Professional communication",
      "Not sure yet",
    ],
    help: "Tell us which programme you’re interested in and what you’d like to know.",
  },
  {
    id: "job-seeker",
    name: "Job seekers",
    title: "Job seeker enquiry",
    field: "Career interest",
    choices: ["Cabin crew", "Airport ground services", "Customer service", "Other aviation roles"],
    help: "Tell us about the roles you’re considering and the support you’re looking for.",
  },
  {
    id: "employer",
    name: "Employers",
    title: "Employer enquiry",
    field: "Workforce need",
    choices: ["Talent acquisition", "Recruitment coordination", "Workforce development", "Other"],
    help: "Tell us about the roles, capabilities or timelines you’re working with.",
  },
  {
    id: "institution",
    name: "Institutions",
    title: "Institutional enquiry",
    field: "Partnership interest",
    choices: ["Academic collaboration", "Corporate readiness", "Professional development", "Other"],
    help: "Tell us about your institution and what you’d like to develop together.",
  },
];

export type Division = (typeof divisions)[number];
export type Audience = (typeof audiences)[number];
export type InfoPath = keyof typeof info;
