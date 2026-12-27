export const IMAGES = {
  heroConsultation: '/src/assets/images/hero_slide_consultation_1798340903515.jpg',
  heroCentre: '/src/assets/images/hero_slide_centre_1798340903492.jpg',
  heroLaboratory: '/src/assets/images/hero_slide_care_1798340904575.jpg',
  serviceConsultation: '/src/assets/images/service_doctor_consultation_1798340901932.jpg',
  serviceLaboratory: '/src/assets/images/service_laboratory_1798340905255.jpg',
  serviceParamedical: '/src/assets/images/service_paramedical_support_1798340905065.jpg',
} as const;

export const BUSINESS = {
  name: "Doctors' Chamber Primary Health Care Services",
  shortName: "Doctors' Chamber",
  subName: 'Primary Health Care Services',
  bengaliName: "ডাক্তার' চেম্বার প্রাইমারী হেলথ কেয়ার সার্ভিসেস",
  category: 'Primary Healthcare Services',
  rating: '4.9',
  ratingOutOf: '5',
  totalReviews: 13,
  address: 'C/227, Survey Park Rd, Survey Park, Santoshpur, Kolkata, West Bengal 700075, India.',
  addressCompact: 'C/227, Survey Park Rd, Survey Park, Santoshpur, Kolkata, West Bengal 700075',
  phoneDisplay: '062909 96338',
  phoneHref: 'tel:+916290996338',
  plusCode: 'F9RV+2R Kolkata, West Bengal',
  openingInfo: 'Open until 11 PM.',
  openingNote:
    'Please contact the centre to confirm current opening hours, doctor availability, and consultation timings.',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=C%2F227%2C+Survey+Park+Rd%2C+Survey+Park%2C+Santoshpur%2C+Kolkata%2C+West+Bengal+700075%2C+India',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=C%2F227%2C+Survey+Park+Rd%2C+Survey+Park%2C+Santoshpur%2C+Kolkata%2C+West+Bengal+700075%2C+India&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Configurable placeholder URL — replace with the verified Google Business Profile review URL when provided.
  googleReviewsUrl: '',
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'consultation', label: 'Consultation', href: '#consultation' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'Healthcare Made More Accessible.',
    heading: 'Multiple Doctors. One Convenient Destination.',
    description:
      'Explore consultation options with doctors according to your healthcare requirements at Survey Park, Kolkata.',
    image: IMAGES.heroConsultation,
    imageAlt: 'Representative image of a calm primary healthcare consultation room',
    imagePosition: 'object-[68%_center]',
  },
  {
    id: 'slide-2',
    eyebrow: 'Primary Healthcare Services',
    heading: 'Your Healthcare, Within Reach.',
    description:
      'Discover consultation, laboratory, and paramedical service information at one location.',
    image: IMAGES.heroCentre,
    imageAlt: 'Representative image of a serene primary healthcare reception and waiting space',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-3',
    eyebrow: 'Survey Park, Santoshpur, Kolkata',
    heading: 'Care That Brings Convenience Closer.',
    description:
      "Connect with Doctors' Chamber Primary Health Care Services in Survey Park, Kolkata.",
    image: IMAGES.heroLaboratory,
    imageAlt: 'Representative image of a clean modern diagnostic laboratory workspace',
    imagePosition: 'object-[70%_center]',
  },
];

export interface ConsultationPillar {
  number: string;
  title: string;
  description: string;
}

export const CONSULTATION_PILLARS: ConsultationPillar[] = [
  {
    number: '01',
    title: 'Doctor Consultation',
    description:
      'Explore available doctors and enquire about consultation according to your medical needs.',
  },
  {
    number: '02',
    title: 'Convenient Access',
    description:
      'Discover a single location where patients can enquire about different healthcare services.',
  },
  {
    number: '03',
    title: 'Patient Guidance',
    description:
      'Contact the centre to learn about available doctors and consultation arrangements.',
  },
  {
    number: '04',
    title: 'Consultation Enquiry',
    description:
      'Get in touch to confirm doctor availability and appointment details.',
  },
];

/**
 * Configurable array for future verified doctor profiles.
 * Intentionally left empty until actual doctor details are supplied.
 */
export interface DoctorProfile {
  id: string;
  name: string;
  designation: string;
  scheduleNote?: string;
}

export const VERIFIED_DOCTOR_PROFILES: DoctorProfile[] = [];

export type EnquiryRequirement =
  | 'Doctor Consultation'
  | 'Laboratory Services'
  | 'Paramedical Services'
  | 'Medicine-Related Enquiry'
  | 'Other';

export const ENQUIRY_REQUIREMENTS: EnquiryRequirement[] = [
  'Doctor Consultation',
  'Laboratory Services',
  'Paramedical Services',
  'Medicine-Related Enquiry',
  'Other',
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  requirement: EnquiryRequirement;
  note: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'doctor-consultation',
    number: '01',
    title: 'Doctor Consultation',
    description:
      'Explore consultation options with different doctors according to your requirements.',
    image: IMAGES.serviceConsultation,
    imageAlt: 'Representative photograph of a physician speaking with a patient during a consultation',
    requirement: 'Doctor Consultation',
    note: 'Contact the centre to confirm doctor availability and consultation timings.',
  },
  {
    id: 'laboratory-services',
    number: '02',
    title: 'Laboratory Services',
    description: 'Enquire about laboratory services associated with the centre.',
    image: IMAGES.serviceLaboratory,
    imageAlt: 'Representative photograph of a clean diagnostic laboratory bench and microscope',
    requirement: 'Laboratory Services',
    note: 'Reach out directly to ask about laboratory service enquiries.',
  },
  {
    id: 'paramedical-services',
    number: '03',
    title: 'Paramedical Services',
    description: 'Connect with the centre regarding available paramedical services.',
    image: IMAGES.serviceParamedical,
    imageAlt: 'Representative photograph of a paramedical professional assisting a patient',
    requirement: 'Paramedical Services',
    note: 'Confirm paramedical service arrangements directly with the centre.',
  },
  {
    id: 'medicine-related-services',
    number: '04',
    title: 'Medicine-Related Services',
    description:
      'Enquire about the medicine-related services mentioned in patient feedback.',
    requirement: 'Medicine-Related Enquiry',
    note: 'Please enquire with the centre regarding medicine-related service details.',
  },
];

export interface FeatureBlock {
  number: string;
  title: string;
  description: string;
  highlight?: string;
  highlightSub?: string;
}

export const WHY_CHOOSE_FEATURES: FeatureBlock[] = [
  {
    number: '01',
    title: 'Multiple Doctor Consultation',
    description:
      'Patients can enquire about different doctors according to their healthcare requirements.',
  },
  {
    number: '02',
    title: 'Healthcare Services at One Location',
    description:
      'The supplied patient feedback mentions laboratory and paramedical services.',
  },
  {
    number: '03',
    title: 'Patient Feedback',
    description: 'Based on supplied Google listing reviews from visitors.',
    highlight: '4.9 / 5',
    highlightSub: '13 Google Reviews',
  },
  {
    number: '04',
    title: 'Convenient Location',
    description: 'C/227, Survey Park Road, Survey Park, Santoshpur, Kolkata.',
  },
];

export interface TestimonialItem {
  id: string;
  reviewer: string;
  rating: number;
  quote: string;
  source: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    reviewer: 'Sanjib Maity',
    rating: 5,
    quote:
      'All services are the best, and all doctors have good behaviour. Medicine sales and paramedical services are the best, with a very good laboratory attached.',
    source: 'Google Review',
  },
  {
    id: 'review-2',
    reviewer: 'Subrata Sinha',
    rating: 5,
    quote:
      'Service is very good. Renowned doctors are available at this place with affordable expenses. I like it very much.',
    source: 'Google Review',
  },
  {
    id: 'review-3',
    reviewer: 'Umesh Varma',
    rating: 5,
    quote:
      'Good idea for consulting doctors as per your requirements at one place.',
    source: 'Google Review',
  },
];

export interface AdvantageBlock {
  number: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  requirement: EnquiryRequirement;
}

export const ADVANTAGE_BLOCKS: AdvantageBlock[] = [
  {
    number: '01',
    kicker: 'Doctor Consultation',
    title: 'Consultation Options Under One Roof',
    description:
      'Explore consultation options with different doctors according to your requirements.',
    image: IMAGES.serviceConsultation,
    imageAlt: 'Representative image of a doctor discussing healthcare notes with a patient',
    imagePosition: 'object-center',
    requirement: 'Doctor Consultation',
  },
  {
    number: '02',
    kicker: 'Laboratory Support',
    title: 'Laboratory Services Associated with the Centre',
    description: 'Enquire about the laboratory services associated with the centre.',
    image: IMAGES.serviceLaboratory,
    imageAlt: 'Representative image of a modern diagnostic laboratory workspace',
    imagePosition: 'object-center',
    requirement: 'Laboratory Services',
  },
  {
    number: '03',
    kicker: 'Paramedical Support',
    title: 'Paramedical Assistance Enquiries',
    description:
      'Learn more about available paramedical services by contacting the centre.',
    image: IMAGES.serviceParamedical,
    imageAlt: 'Representative image of a healthcare professional assisting a patient',
    imagePosition: 'object-center',
    requirement: 'Paramedical Services',
  },
];
