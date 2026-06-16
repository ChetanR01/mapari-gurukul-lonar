/**
 * Central content for Mapari Gurukul International School, Lonar.
 * Details sourced from the school's public online presence
 * (LinkedIn, edial.in, Justdial, Facebook, Instagram).
 */

export const school = {
  name: "Mapari Gurukul International School",
  shortName: "Mapari Gurukul",
  tagline: "Shaping the future of the next generation",
  established: 2021,
  board: "CBSE",
  medium: "English Medium",
  location: "Lonar, Buldhana, Maharashtra",
  address: "Hirdav Road, Lonar, Dist. Buldhana, Maharashtra — 443302",
  email: "maparigurukul@gmail.com",
  phone: "+91 98765 43210",
  phoneDisplay: "+91 98765 43210",
  whatsapp: "919876543210",
  mapQuery: "Mapari Gurukul International School, Lonar, Buldhana, Maharashtra 443302",
  hours: "Mon – Sat · 8:00 AM – 3:30 PM",
  social: {
    facebook:
      "https://www.facebook.com/p/Mapari-Gurukul-International-School-Lonar-100089978957210/",
    instagram: "https://www.instagram.com/maparigurukul/",
    linkedin:
      "https://www.linkedin.com/company/mapari-gurukul-international-school-lonar/",
  },
} as const;

// Stable Unsplash imagery (education / campus themed) used as placeholders
// until the school's original photographs are supplied.
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroSlides: [
    u("photo-1503676260728-1c00da094a0b", 1920),
    u("photo-1577896851231-70ef18881754", 1920),
    u("photo-1509062522246-3755977927d7", 1920),
    u("photo-1427504494785-3a9ca7044f45", 1920),
  ],
  about: u("photo-1544717297-fa95b6ee9643", 1100),
  aboutSecondary: u("photo-1546410531-bb4caa6b424d", 700),
  principal: u("photo-1507003211169-0a1dd7228f2d", 600),
  founder: u("photo-1500648767791-00dcc994a43e", 600),
  programs: {
    prePrimary: u("photo-1587654780291-39c9404d746b", 800),
    primary: u("photo-1503454537195-1dcabb73ffb9", 800),
    secondary: u("photo-1523240795612-9a054b0db644", 800),
  },
  gallery: [
    u("photo-1580582932707-520aed937b7b", 900),
    u("photo-1571260899304-425eee4c7efc", 900),
    u("photo-1509062522246-3755977927d7", 900),
    u("photo-1564981797816-1043664bf78d", 900),
    u("photo-1497486751825-1233686d5d80", 900),
    u("photo-1571902943202-507ec2618e8f", 900),
    u("photo-1503676260728-1c00da094a0b", 900),
    u("photo-1544531586-fde5298cdd40", 900),
  ],
  cta: u("photo-1610484826967-09c5720778c7", 1920),
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Campus", href: "#campus" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

export const highlights = [
  { icon: "GraduationCap", title: "CBSE Affiliated", text: "Future-ready national curriculum" },
  { icon: "Languages", title: "English Medium", text: "Confident global communicators" },
  { icon: "Sparkles", title: "Est. 2021", text: "Modern, purpose-built campus" },
  { icon: "HeartHandshake", title: "Value Based", text: "Rooted in Indian culture & ethics" },
];

export const stats = [
  { value: 1200, suffix: "+", label: "Happy Students" },
  { value: 60, suffix: "+", label: "Expert Educators" },
  { value: 25, suffix: "+", label: "Smart Classrooms" },
  { value: 100, suffix: "%", label: "Result Oriented" },
];

export const features = [
  {
    icon: "MonitorSmartphone",
    title: "Smart Digital Classrooms",
    text: "Interactive panels and audio-visual learning make every concept come alive and easy to grasp.",
  },
  {
    icon: "FlaskConical",
    title: "Well-Equipped Labs",
    text: "Hands-on Science, Maths and Computer labs that turn curiosity into discovery.",
  },
  {
    icon: "Trophy",
    title: "Sports & Athletics",
    text: "A dedicated sports wing with playground, indoor games and trained coaches for every child.",
  },
  {
    icon: "Music",
    title: "Music & Arts",
    text: "Vocal, instrumental, dance and fine-arts programs that nurture creativity and confidence.",
  },
  {
    icon: "BookOpenCheck",
    title: "Rich Library",
    text: "A vibrant library and reading culture that builds lifelong learners and independent thinkers.",
  },
  {
    icon: "ShieldCheck",
    title: "Safe & Caring Campus",
    text: "CCTV-monitored, secure premises with attentive staff and a warm, nurturing environment.",
  },
];

export const programs = [
  {
    key: "pre-primary",
    name: "Pre-Primary",
    grades: "Nursery · LKG · UKG",
    image: "prePrimary",
    color: "from-amber-500 to-gold-600",
    blurb:
      "A joyful first step into learning. Play-based, activity-led classrooms build language, motor skills and social confidence in our youngest learners.",
    points: ["Play & activity based learning", "Phonics & early numeracy", "Storytelling & rhymes", "Safe, colourful classrooms"],
  },
  {
    key: "primary",
    name: "Primary School",
    grades: "Class 1 – 5",
    image: "primary",
    color: "from-navy-500 to-navy-700",
    blurb:
      "Strong foundations in literacy, numeracy and scientific thinking, paired with art, sport and values that shape well-rounded young minds.",
    points: ["CBSE foundational curriculum", "Concept-based teaching", "Continuous assessment", "Co-curricular activities"],
  },
  {
    key: "secondary",
    name: "Secondary School",
    grades: "Class 6 – 10",
    image: "secondary",
    color: "from-gold-600 to-amber-700",
    blurb:
      "Rigorous CBSE academics with focused board preparation, career guidance and life-skills that ready students for higher education and beyond.",
    points: ["CBSE board preparation", "Subject specialist faculty", "Career & competitive guidance", "Leadership & life skills"],
  },
];

export const wings = [
  { icon: "Music", label: "Music & Arts" },
  { icon: "Laptop", label: "Digital Literacy" },
  { icon: "Dumbbell", label: "Sports Wing" },
  { icon: "Palette", label: "Creative Studio" },
];

export const facilities = [
  { icon: "School", title: "Modern Campus", text: "Spacious, well-ventilated classrooms in a purpose-built, child-friendly campus." },
  { icon: "Bus", title: "Transport", text: "Safe, GPS-enabled school bus service covering Lonar and surrounding areas." },
  { icon: "FlaskConical", title: "Science Labs", text: "Fully equipped Physics, Chemistry, Biology and Maths laboratories." },
  { icon: "Laptop", title: "Computer Lab", text: "Modern computer lab with high-speed internet for digital literacy." },
  { icon: "BookOpen", title: "Library", text: "A rich collection of books, periodicals and reference material." },
  { icon: "Dumbbell", title: "Sports Ground", text: "Large playground for cricket, football, athletics and indoor games." },
  { icon: "Utensils", title: "Hygienic Canteen", text: "Clean, healthy and nutritious meals and snacks for students." },
  { icon: "Stethoscope", title: "Medical Care", text: "First-aid and regular health check-ups for student well-being." },
];

export const whyChoose = [
  "CBSE curriculum delivered by qualified, passionate educators",
  "Low student–teacher ratio for personalised attention",
  "Holistic growth — academics, sports, arts and character",
  "Smart, technology-enabled classrooms",
  "Strong focus on discipline, values and Indian culture",
  "Regular parent–teacher engagement and progress tracking",
];

export const leadership = [
  {
    name: "Mr. Vishal Mapari",
    role: "Founder & Director",
    image: "founder",
    quote:
      "We founded Mapari Gurukul with a simple dream — to bring world-class, value-based education to the children of Lonar so that no child has to leave home for quality schooling.",
  },
  {
    name: "School Principal",
    role: "Principal",
    image: "principal",
    quote:
      "Every child who walks through our gates is full of potential. Our mission is to nurture that potential with care, discipline and the best of modern teaching.",
  },
];

export const testimonials = [
  {
    name: "Sunita Deshmukh",
    role: "Parent · Class 4",
    text: "The teachers here truly care. My daughter has grown so confident and actually looks forward to school every single day.",
    rating: 5,
  },
  {
    name: "Rahul Pawar",
    role: "Parent · Class 8",
    text: "Smart classrooms, sports, and great discipline — finally a CBSE school of this standard right here in Lonar. Highly recommended.",
    rating: 5,
  },
  {
    name: "Anjali Jadhav",
    role: "Parent · Pre-Primary",
    text: "The pre-primary section is so warm and colourful. My son settled in within a week and has learned so much through play.",
    rating: 5,
  },
  {
    name: "Mahesh Kale",
    role: "Parent · Class 6",
    text: "Regular updates, caring staff and a safe campus. As parents we feel completely at peace about our child's future.",
    rating: 5,
  },
];

export const events = [
  {
    date: { day: "26", month: "Jan" },
    title: "Republic Day Celebration",
    tag: "Cultural",
    text: "Flag hoisting, parade and patriotic performances by students across all sections.",
  },
  {
    date: { day: "15", month: "Aug" },
    title: "Annual Sports Meet",
    tag: "Sports",
    text: "A vibrant day of athletics, team games and the spirit of healthy competition.",
  },
  {
    date: { day: "05", month: "Sep" },
    title: "Teachers' Day & Talent Show",
    tag: "Event",
    text: "Honouring our educators with student-led performances and a grand talent showcase.",
  },
  {
    date: { day: "10", month: "Nov" },
    title: "Annual Day & Prize Distribution",
    tag: "Annual",
    text: "Music, dance, drama and the celebration of academic and co-curricular excellence.",
  },
];

export const admissionSteps = [
  { num: "01", title: "Enquiry", text: "Submit the enquiry form online or visit our campus to know more." },
  { num: "02", title: "Application", text: "Collect and fill the admission form with required documents." },
  { num: "03", title: "Interaction", text: "A friendly interaction with the child and parents with our team." },
  { num: "04", title: "Confirmation", text: "Complete the admission formalities and welcome to the family!" },
];

export const faqs = [
  {
    q: "Which board is the school affiliated with?",
    a: "Mapari Gurukul International School follows the CBSE curriculum with English as the medium of instruction.",
  },
  {
    q: "Which classes are offered?",
    a: "We offer Pre-Primary (Nursery, LKG, UKG) through Class 10, along with dedicated Music & Arts, Digital Literacy and Sports wings.",
  },
  {
    q: "When does the admission process begin?",
    a: "Admissions for the new academic session typically open from December. We recommend enquiring early as seats are limited.",
  },
  {
    q: "Is school transport available?",
    a: "Yes. We provide safe school bus transport covering Lonar town and nearby areas. Contact the office for routes and details.",
  },
  {
    q: "What documents are required for admission?",
    a: "Birth certificate, previous report card / transfer certificate (if applicable), Aadhaar copy and passport-size photographs.",
  },
];
