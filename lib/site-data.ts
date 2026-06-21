export const business = {
  name: "Prime Print Solutions",
  tagline: "Complete Identity & Printing Solutions",
  phone: "+91 7011046379",
  phoneRaw: "917011046379",
  whatsapp: "917011046379",
  email: "info@primeprintsolutions.in",
  location: "Delhi NCR, India",
};

export function waLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export type ServiceItem = {
  name: string;
  description: string;
  benefits: string[];
};

export type ServiceCategory = {
  id: string;
  title: string;
  intro: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "schools",
    title: "School Solutions",
    intro:
      "Everything a school needs to identify students and staff, recognise achievement, and run a secure campus.",
    items: [
      {
        name: "Student ID Cards",
        description: "Durable, tamper-resistant ID cards for daily campus use.",
        benefits: ["Bulk batch printing", "School branding & house colours", "Scratch-resistant finish"],
      },
      {
        name: "Staff ID Cards",
        description: "Professional ID cards for teaching and non-teaching staff.",
        benefits: ["Role-based design options", "Quick reprints for new joiners", "Consistent school identity"],
      },
      {
        name: "School Badges",
        description: "Embroidered and printed badges for uniforms and blazers.",
        benefits: ["Custom shapes & crests", "Iron-on or sew-on options", "Bulk school orders"],
      },
      {
        name: "House Badges",
        description: "Colour-coded badges to identify student houses at a glance.",
        benefits: ["Matches house colour scheme", "Affordable per-unit pricing", "Fast reorders each session"],
      },
      {
        name: "Certificates",
        description: "Printed certificates for academics, sports, and annual functions.",
        benefits: ["Premium paper options", "Custom school letterhead design", "Same-batch consistency"],
      },
      {
        name: "Lanyards",
        description: "Comfortable, branded lanyards for ID cards and events.",
        benefits: ["School logo printing", "Durable weave options", "Bulk pricing available"],
      },
      {
        name: "Card Holders",
        description: "Protective holders to extend the life of ID cards.",
        benefits: ["Transparent & coloured options", "Clip and lanyard variants", "Ordered alongside ID cards"],
      },
    ],
  },
  {
    id: "corporate",
    title: "Corporate Solutions",
    intro:
      "Identity systems that help offices manage employees, visitors, and events with a professional, secure look.",
    items: [
      {
        name: "Employee ID Cards",
        description: "Professional ID cards for daily workplace identification.",
        benefits: ["Corporate branding included", "Easy bulk reordering", "Optional RFID-ready stock"],
      },
      {
        name: "Visitor Passes",
        description: "Simple, secure passes to track visitor movement on-site.",
        benefits: ["Daily or reusable formats", "Custom validity fields", "Quick turnaround"],
      },
      {
        name: "Event Badges",
        description: "Badges for conferences, seminars, and corporate events.",
        benefits: ["Designed per event theme", "Fast production timelines", "Name & role personalisation"],
      },
      {
        name: "Corporate Badges",
        description: "Branded badges for teams, departments, or partner programmes.",
        benefits: ["Consistent brand identity", "Metal or PVC finish options", "Bulk department orders"],
      },
      {
        name: "PVC Cards",
        description: "Standard durable cards for ID, access, and membership use.",
        benefits: ["Long-lasting material", "Sharp, fade-resistant printing", "Reliable bulk supply"],
      },
      {
        name: "Acrylic Cards",
        description: "Premium acrylic cards for a polished, modern look.",
        benefits: ["Premium finish for leadership cards", "Sturdy & long-lasting", "Stands out from standard PVC"],
      },
      {
        name: "Identity Solutions",
        description: "End-to-end design and supply of complete identity systems.",
        benefits: ["One vendor for all formats", "Consistent design across materials", "Ongoing support for new joiners"],
      },
    ],
  },
  {
    id: "printing",
    title: "Printing Solutions",
    intro:
      "General print materials for schools and businesses that need more than just cards and badges.",
    items: [
      {
        name: "Pamphlets",
        description: "Informational pamphlets for admissions, events, and offers.",
        benefits: ["Custom layouts", "Bulk print discounts", "Quick reprints for campaigns"],
      },
      {
        name: "Flyers",
        description: "Eye-catching flyers for promotions and announcements.",
        benefits: ["Sharp colour printing", "Multiple paper weight options", "Fast delivery for time-bound events"],
      },
      {
        name: "Certificates",
        description: "Same trusted certificate printing for corporate recognition.",
        benefits: ["Professional templates", "Premium paper stock", "Batch consistency guaranteed"],
      },
      {
        name: "Corporate Printing Materials",
        description: "Letterheads, forms, and other routine office print needs.",
        benefits: ["Single vendor convenience", "Reliable repeat ordering", "Competitive bulk pricing"],
      },
    ],
  },
];

export const whyChooseUs = [
  {
    title: "Quality Materials",
    description:
      "We use durable card stock, fade-resistant printing, and reliable finishing so your ID cards and badges hold up to daily use.",
  },
  {
    title: "Reliable Service",
    description:
      "From your first message to final delivery, we keep you updated at every step so there are no surprises.",
  },
  {
    title: "Competitive Pricing",
    description:
      "Transparent, bulk-friendly pricing designed for school budgets and corporate procurement processes.",
  },
  {
    title: "Personalized Support",
    description:
      "You speak directly with our team, not a call centre. Every order gets individual attention to design and detail.",
  },
  {
    title: "Fast Turnaround",
    description:
      "We understand school sessions and onboarding deadlines, and plan production to get you delivery on time.",
  },
];

export const galleryItems = [
  { name: "Student ID Cards", category: "Schools" },
  { name: "Staff ID Cards", category: "Schools" },
  { name: "Employee ID Cards", category: "Corporate" },
  { name: "Visitor Passes", category: "Corporate" },
  { name: "School Badges", category: "Schools" },
  { name: "Corporate Badges", category: "Corporate" },
  { name: "Acrylic Cards", category: "Corporate" },
  { name: "Certificates", category: "Schools & Corporate" },
];

export const industries = [
  "Schools",
  "Colleges",
  "Coaching Institutes",
  "Corporate Offices",
  "Manufacturing Units",
  "Hospitals",
  "Event Organizers",
];

export const processSteps = [
  {
    step: "1",
    title: "Share Requirement",
    description: "Send us your details on WhatsApp or call — quantity, design needs, and timeline.",
  },
  {
    step: "2",
    title: "Receive Design & Quote",
    description: "We share a sample design and transparent quote for your approval.",
  },
  {
    step: "3",
    title: "Approve Production",
    description: "Once you approve, we move straight into production with quality checks.",
  },
  {
    step: "4",
    title: "Delivery",
    description: "Your order is packed and delivered on schedule, ready to use.",
  },
];

export const testimonials = [
  {
    quote:
      "The student ID cards were exactly what we needed before the new session started. Communication was easy and the team accommodated our last-minute quantity change.",
    name: "Principal",
    role: "Senior Secondary School, Ghaziabad",
  },
  {
    quote:
      "We needed staff ID cards and visitor passes reprinted quickly after our admin records were updated. Prime Print Solutions turned it around faster than our previous vendor.",
    name: "School Administrator",
    role: "CBSE School, Noida",
  },
  {
    quote:
      "Ordering employee ID cards for a growing team used to be a hassle. Now it's a simple WhatsApp message and a quick approval. Pricing has also been consistent and fair.",
    name: "HR Manager",
    role: "Corporate Office, Delhi NCR",
  },
];

export const faqs = [
  {
    question: "Do you accept bulk orders?",
    answer:
      "Yes. Bulk orders for schools and corporate offices are our core focus, and pricing improves with quantity. Share your expected order size on WhatsApp for an accurate quote.",
  },
  {
    question: "Can you create a custom design for our school or company?",
    answer:
      "Yes. We design ID cards, badges, and certificates around your logo, colours, and branding guidelines. You'll see a sample before we begin production.",
  },
  {
    question: "What is your typical delivery timeline?",
    answer:
      "Timelines depend on quantity and customisation, but we plan production around your deadline — including school session start dates and onboarding schedules. We'll confirm a clear timeline before you approve the order.",
  },
  {
    question: "Do you print student and staff ID cards for schools?",
    answer:
      "Yes. We handle student ID cards, staff ID cards, school badges, house badges, certificates, lanyards, and card holders for schools across Delhi NCR.",
  },
  {
    question: "Can you supply employee ID cards for our office?",
    answer:
      "Yes. We produce employee ID cards, visitor passes, event badges, corporate badges, PVC cards, and acrylic cards for corporate offices of all sizes.",
  },
  {
    question: "Do you offer visitor passes for offices?",
    answer:
      "Yes. We can design daily-use or reusable visitor passes with custom fields suited to your office's security process.",
  },
  {
    question: "How does the quotation process work?",
    answer:
      "Share your requirement on WhatsApp or by phone, including approximate quantity and any design preferences. We respond with a sample design and a clear, itemised quote.",
  },
  {
    question: "Which areas in Delhi NCR do you serve?",
    answer:
      "We serve schools and businesses across Delhi NCR, including Delhi, Noida, Ghaziabad, Gurugram, and Faridabad.",
  },
];
