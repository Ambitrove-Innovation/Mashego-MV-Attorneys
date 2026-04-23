import { Service, NavItem, ContactInfo, Testimonial, FAQ, Differentiator } from "../types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    id: "personal-injury",
    title: "Personal Injury",
    description: "Expert legal representation for accident victims to ensure fair compensation.",
    icon: "ShieldAlert",
  },
  {
    id: "family-law",
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family legal matters.",
    icon: "Users",
  },
  {
    id: "criminal-defense",
    title: "Criminal Defense",
    description: "Robust defense strategies to protect your rights and future.",
    icon: "Gavel",
  },
  {
    id: "commercial-law",
    title: "Commercial Law",
    description: "Tailored legal solutions for businesses, from startups to established firms.",
    icon: "Briefcase",
  },
];

export const CONTACT_INFO: ContactInfo = {
  phone: "+27 12 345 6789",
  email: "info@mashego-mv.co.za",
  address: "123 Justice Street, Pretoria Central, Pretoria, 0001",
  officeHours: "Mon - Fri: 8:00 AM - 5:00 PM",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "David Tlale",
    role: "Business Owner",
    content: "Mashego MV Attorneys provided exceptional guidance during our corporate restructuring. Their attention to detail and strategic approach saved our company significant resources.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "2",
    name: "Sarah Mofokeng",
    role: "Private Client",
    content: "Navigating family law can be daunting, but the team handled my case with profound empathy and fierce dedication. I couldn't have asked for better representation in Pretoria.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "3",
    name: "Karabo Ndlovu",
    role: "Entrepreneur",
    content: "Their commercial litigation expertise is unmatched. When our startup faced a critical dispute, they resolved it swiftly and favorably. A truly results-driven firm.",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=200",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: "Client-Centric Approach",
    description: "We prioritize your unique needs, ensuring transparent communication and personalized legal strategies every step of the way.",
    icon: "Users",
  },
  {
    title: "Proven Track Record",
    description: "Our history of successful settlements and favorable verdicts speaks to our unwavering dedication to achieving the best outcomes.",
    icon: "ShieldCheck",
  },
  {
    title: "Deep Expertise",
    description: "Our specialized knowledge in family, corporate, and litigation law allows us to navigate complex legal frameworks effectively.",
    icon: "Scale",
  },
  {
    title: "Results-Driven",
    description: "We are committed to swift, strategic, and cost-effective legal interventions without compromising on quality or integrity.",
    icon: "Target",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "What areas of law do you specialize in?",
    answer: "We specialize in Family Law (Divorce, Custody, Maintenance), Litigation (Civil, Labour & Commercial), and Corporate Law (Business & Commercial Legal Solutions).",
  },
  {
    question: "Do you charge for the initial consultation?",
    answer: "We offer a preliminary case assessment. Please contact our office directly to discuss our consultation fees and how we can best assist you with your specific legal matter.",
  },
  {
    question: "How long will my legal matter take to resolve?",
    answer: "The duration depends entirely on the complexity of your case. We strive for efficient resolutions and will provide a projected timeline during our consultation based on the specifics of your situation.",
  },
  {
    question: "Can I do a virtual consultation?",
    answer: "Yes, we accommodate clients throughout South Africa and internationally by offering secure virtual consultations via Microsoft Teams, Zoom, or Google Meet.",
  },
];
