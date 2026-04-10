/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { 
  Play, 
  CheckCircle2, 
  ArrowUpRight, 
  ChevronDown, 
  Star, 
  GraduationCap, 
  Zap,
  BookOpen,
  Target,
  Shield,
  BarChart3,
  Globe,
  ArrowRight,
  Quote,
  Lock,
  Users,
  Award,
  Clock,
  Compass,
  AlertTriangle,
  Youtube,
  Instagram,
  MessageCircle,
  School,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Languages,
  X
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import { translations } from "./translations";

const getTickerData = (t: any) => [
  { symbol: "FREE", price: t.ticker.careerGuidance, change: t.ticker.availableNow },
  { symbol: "ADMISSION", price: t.ticker.admission, change: t.ticker.open2026 },
  { symbol: "BSCC", price: t.ticker.bsccLoan, change: t.ticker.easyProcess },
  { symbol: "GUIDANCE", price: t.ticker.expertAdvice, change: t.ticker.trusted },
];

const getCourseCategories = (t: any) => [
  {
    id: "engineering",
    title: t.hi ? "इंजीनियरिंग" : "Engineering",
    icon: GraduationCap,
    description: t.hi ? "अत्याधुनिक तकनीक और नवाचार के साथ भविष्य को आकार दें।" : "Shape the future with cutting-edge technology and innovation.",
    courses: [
      {
        name: t.hi ? "बी.टेक (एआई और डेटा साइंस)" : "B.Tech (AI & Data Science)",
        detail: t.hi ? "आर्टिफिशियल इंटेलिजेंस, मशीन लर्निंग और बिग डेटा एनालिटिक्स में विशेषज्ञता। भविष्य की तकनीक के लिए तैयार हों।" : "Specialization in Artificial Intelligence, Machine Learning, and Big Data Analytics. Get ready for the technology of the future.",
        duration: t.hi ? "4 वर्ष" : "4 Years",
        eligibility: t.hi ? "PCM के साथ 12वीं।" : "12th with PCM.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "बी.टेक (सिविल, मैकेनिकल, सीएसई)" : "B.Tech (Civil, Mechanical, CSE)",
        detail: t.hi ? "कोर इंजीनियरिंग शाखाएं जो बुनियादी ढांचे, मशीनरी और सॉफ्टवेयर सिस्टम के डिजाइन और विकास पर केंद्रित हैं।" : "Core engineering branches focusing on design and development of infrastructure, machinery, and software systems.",
        duration: t.hi ? "4 वर्ष" : "4 Years",
        eligibility: t.hi ? "PCM के साथ 12वीं।" : "12th with PCM.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "बी.टेक बायोटेक्नोलॉजी" : "B.Tech Biotechnology",
        detail: t.hi ? "जैविक प्रणालियों और जीवित जीवों का उपयोग करके उत्पादों को विकसित करने या बनाने के लिए इंजीनियरिंग सिद्धांतों का अनुप्रयोग।" : "Application of engineering principles to biological systems and living organisms to develop or make products.",
        duration: t.hi ? "4 वर्ष" : "4 Years",
        eligibility: t.hi ? "PCM/PCB के साथ 12वीं।" : "12th with PCM/PCB.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "बी.टेक एग्रीकल्चर" : "B.Tech Agriculture",
        detail: t.hi ? "कृषि उत्पादन और प्रसंस्करण में इंजीनियरिंग का उपयोग। आधुनिक खेती और खाद्य सुरक्षा के लिए महत्वपूर्ण।" : "Use of engineering in agricultural production and processing. Crucial for modern farming and food security.",
        duration: t.hi ? "4 वर्ष" : "4 Years",
        eligibility: t.hi ? "PCM/PCB के साथ 12वीं।" : "12th with PCM/PCB.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "management",
    title: t.hi ? "प्रबंधन" : "Management",
    icon: BarChart3,
    description: t.hi ? "व्यापार प्रशासन और नेतृत्व कौशल में विशेषज्ञता हासिल करें।" : "Gain expertise in business administration and leadership skills.",
    courses: [
      {
        name: t.hi ? "बीबीए (मार्केटिंग, फाइनेंस)" : "BBA (Marketing, Finance)",
        detail: t.hi ? "मार्केटिंग और फाइनेंस में विशेषज्ञता के साथ बिजनेस एडमिनिस्ट्रेशन की बुनियादी समझ।" : "Fundamental understanding of business administration with specializations in Marketing and Finance.",
        duration: t.hi ? "3 वर्ष" : "3 Years",
        eligibility: t.hi ? "किसी भी विषय में 12वीं।" : "12th in any discipline.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "एमबीए (मार्केटिंग, फाइनेंस, एचआर)" : "MBA (Marketing, Finance, HR)",
        detail: t.hi ? "रणनीतिक प्रबंधन, वित्त, विपणन और मानव संसाधन में उन्नत नेतृत्व और प्रबंधन कौशल।" : "Advanced leadership and management skills in strategic management, finance, marketing, and human resources.",
        duration: t.hi ? "2 वर्ष" : "2 Years",
        eligibility: t.hi ? "किसी भी विषय में स्नातक।" : "Graduation in any discipline.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "it",
    title: t.hi ? "आईटी पाठ्यक्रम" : "IT Courses",
    icon: Globe,
    description: t.hi ? "सूचना प्रौद्योगिकी और सॉफ्टवेयर विकास की दुनिया में कदम रखें।" : "Step into the world of Information Technology and software development.",
    courses: [
      {
        name: t.hi ? "बीसीए (बैचलर ऑफ कंप्यूटर एप्लीकेशन)" : "BCA (Bachelor of Computer Application)",
        detail: t.hi ? "कंप्यूटर अनुप्रयोगों और सॉफ्टवेयर विकास की बुनियादी बातों पर केंद्रित है।" : "Focuses on the fundamentals of computer applications and software development.",
        duration: t.hi ? "3 वर्ष" : "3 Years",
        eligibility: t.hi ? "किसी भी विषय में 12वीं (अधिमानतः गणित के साथ)।" : "12th in any discipline (preferably with Math).",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "एमसीए (मास्टर ऑफ कंप्यूटर एप्लीकेशन)" : "MCA (Master of Computer Application)",
        detail: t.hi ? "सॉफ्टवेयर विकास, डेटाबेस प्रबंधन और नेटवर्किंग में उन्नत ज्ञान।" : "Advanced knowledge in software development, database management, and networking.",
        duration: t.hi ? "2 वर्ष" : "2 Years",
        eligibility: t.hi ? "बीसीए/बीएससी (आईटी/सीएस) या समकक्ष।" : "BCA/B.Sc (IT/CS) or equivalent.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "medical",
    title: t.hi ? "मेडिकल / एलाइड" : "Medical / Allied",
    icon: Shield,
    description: t.hi ? "स्वास्थ्य सेवा और फिजियोथेरेपी में अपना करियर बनाएं।" : "Build your career in healthcare and medical sciences.",
    courses: [
      {
        name: t.hi ? "बीपीटी (फिजियोथेरेपी)" : "BPT (Physiotherapy)",
        detail: t.hi ? "शारीरिक चिकित्सा और पुनर्वास में विशेषज्ञता। लोगों को शारीरिक गतिशीलता बहाल करने में मदद करें।" : "Specialization in physical therapy and rehabilitation. Help people restore physical mobility.",
        duration: t.hi ? "4.5 वर्ष" : "4.5 Years",
        eligibility: t.hi ? "PCB के साथ 12वीं।" : "12th with PCB.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "science",
    title: t.hi ? "विज्ञान" : "Science",
    icon: BookOpen,
    description: t.hi ? "कृषि और जैव प्रौद्योगिकी के वैज्ञानिक पहलुओं का अन्वेषण करें।" : "Explore the scientific aspects of agriculture and biotechnology.",
    courses: [
      {
        name: t.hi ? "बीएससी एग्रीकल्चर" : "BSc Agriculture",
        detail: t.hi ? "कृषि विज्ञान, फसल उत्पादन और मृदा प्रबंधन का व्यापक अध्ययन।" : "Comprehensive study of agricultural science, crop production, and soil management.",
        duration: t.hi ? "4 वर्ष" : "4 Years",
        eligibility: t.hi ? "PCB/PCM के साथ 12वीं।" : "12th with PCB/PCM.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "बीएससी बायोटेक्नोलॉजी" : "BSc Biotechnology",
        detail: t.hi ? "जीव विज्ञान और प्रौद्योगिकी का संगम। अनुसंधान और विकास के लिए आदर्श।" : "Convergence of biology and technology. Ideal for research and development.",
        duration: t.hi ? "3 वर्ष" : "3 Years",
        eligibility: t.hi ? "PCB के साथ 12वीं।" : "12th with PCB.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "professional",
    title: t.hi ? "प्रोफेशनल" : "Professional",
    icon: Target,
    description: t.hi ? "होटल प्रबंधन और फैशन डिजाइनिंग में रचनात्मक करियर।" : "Creative careers in hotel management and fashion designing.",
    courses: [
      {
        name: t.hi ? "होटल मैनेजमेंट" : "Hotel Management",
        detail: t.hi ? "आतिथ्य सत्कार, पाक कला और फ्रंट ऑफिस प्रबंधन में प्रशिक्षण।" : "Training in hospitality, culinary arts, and front office management.",
        duration: t.hi ? "3-4 वर्ष" : "3-4 Years",
        eligibility: t.hi ? "किसी भी विषय में 12वीं।" : "12th in any discipline.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "फैशन डिजाइनिंग" : "Fashion Designing",
        detail: t.hi ? "कपड़ा डिजाइन, परिधान निर्माण और फैशन प्रवृत्तियों का अध्ययन।" : "Study of textile design, apparel construction, and fashion trends.",
        duration: t.hi ? "3-4 वर्ष" : "3-4 Years",
        eligibility: t.hi ? "किसी भी विषय में 12वीं।" : "12th in any discipline.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "diploma",
    title: t.hi ? "डिप्लोमा" : "Diploma",
    icon: Award,
    description: t.hi ? "पॉलिटेक्निक के माध्यम से तकनीकी कौशल हासिल करें।" : "Gain technical skills through Polytechnic.",
    courses: [
      {
        name: t.hi ? "पॉलिटेक्निक (सीएसई, सिविल, मैकेनिकल)" : "Polytechnic (CSE, Civil, Mechanical)",
        detail: t.hi ? "इंजीनियरिंग की विभिन्न शाखाओं में व्यावहारिक तकनीकी प्रशिक्षण।" : "Practical technical training in various branches of engineering.",
        duration: t.hi ? "3 वर्ष" : "3 Years",
        eligibility: t.hi ? "10वीं या 12वीं।" : "10th or 12th.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "extra",
    title: t.hi ? "अतिरिक्त पाठ्यक्रम" : "Extra Courses",
    icon: Star,
    description: t.hi ? "कानून, नर्सिंग और डिजिटल मार्केटिंग जैसे विविध क्षेत्रों में विशेषज्ञता।" : "Specialization in diverse fields like Law, Nursing, and Digital Marketing.",
    courses: [
      {
        name: t.hi ? "लॉ (LLB / BA-LLB)" : "Law (LLB / BA-LLB)",
        detail: t.hi ? "कानूनी सिद्धांतों, न्यायशास्त्र और वकालत का अध्ययन।" : "Study of legal principles, jurisprudence, and advocacy.",
        duration: t.hi ? "3-5 वर्ष" : "3-5 Years",
        eligibility: t.hi ? "स्नातक (LLB के लिए) या 12वीं (BA-LLB के लिए)।" : "Graduation (for LLB) or 12th (for BA-LLB).",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "नर्सिंग / GNM / ANM" : "Nursing / GNM / ANM",
        detail: t.hi ? "रोगी देखभाल और स्वास्थ्य सेवा प्रबंधन में व्यापक प्रशिक्षण।" : "Comprehensive training in patient care and healthcare management.",
        duration: t.hi ? "2-4 वर्ष" : "2-4 Years",
        eligibility: t.hi ? "12वीं (अधिमानतः विज्ञान)।" : "12th (preferably Science).",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "पैरामेडिकल" : "Paramedical",
        detail: t.hi ? "चिकित्सा निदान और आपातकालीन सेवाओं में तकनीकी सहायता।" : "Technical support in medical diagnostics and emergency services.",
        duration: t.hi ? "2-3 वर्ष" : "2-3 Years",
        eligibility: t.hi ? "12वीं विज्ञान।" : "12th Science.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "एविएशन / केबिन क्रू" : "Aviation / Cabin Crew",
        detail: t.hi ? "विमानन उद्योग, ग्राहक सेवा और सुरक्षा प्रक्रियाओं में प्रशिक्षण।" : "Training in aviation industry, customer service, and safety procedures.",
        duration: t.hi ? "1 वर्ष" : "1 Year",
        eligibility: t.hi ? "किसी भी विषय में 12वीं।" : "12th in any discipline.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "डिजिटल मार्केटिंग" : "Digital Marketing",
        detail: t.hi ? "ऑनलाइन विज्ञापन, सोशल मीडिया और एसईओ रणनीतियों में महारत हासिल करें।" : "Master online advertising, social media, and SEO strategies.",
        duration: t.hi ? "3-6 महीने" : "3-6 Months",
        eligibility: t.hi ? "10वीं/12वीं या स्नातक।" : "10th/12th or Graduation.",
        benefits: t.courses.defaultBenefits
      }
    ]
  },
  {
    id: "graduation",
    title: t.hi ? "ग्रेजुएशन (PG)" : "Graduation (PG)",
    icon: GraduationCap,
    description: t.hi ? "उन्नत विशेषज्ञता और नेतृत्व कौशल के साथ अपने करियर को नई ऊंचाइयों पर ले जाएं।" : "Take your career to new heights with advanced specialization and leadership skills.",
    courses: [
      {
        name: t.hi ? "एमबीए (मास्टर ऑफ बिजनेस एडमिनिस्ट्रेशन)" : "MBA (Master of Business Administration)",
        detail: t.hi ? "रणनीतिक प्रबंधन, वित्त, विपणन और मानव संसाधन में विशेषज्ञता। कॉर्पोरेट नेतृत्व के लिए तैयार हों।" : "Specialization in Strategic Management, Finance, Marketing, and HR. Get ready for corporate leadership.",
        duration: t.hi ? "2 वर्ष" : "2 Years",
        eligibility: t.hi ? "किसी भी विषय में स्नातक।" : "Graduation in any discipline.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "एम.टेक (मास्टर ऑफ टेक्नोलॉजी)" : "M.Tech (Master of Technology)",
        detail: t.hi ? "इंजीनियरिंग और प्रौद्योगिकी में उन्नत अनुसंधान और तकनीकी विशेषज्ञता।" : "Advanced research and technical expertise in engineering and technology.",
        duration: t.hi ? "2 वर्ष" : "2 Years",
        eligibility: t.hi ? "बी.ई. / बी.टेक या समकक्ष।" : "B.E. / B.Tech or equivalent.",
        benefits: t.courses.defaultBenefits
      },
      {
        name: t.hi ? "एमसीए (मास्टर ऑफ कंप्यूटर एप्लीकेशन)" : "MCA (Master of Computer Application)",
        detail: t.hi ? "सॉफ्टवेयर विकास, डेटाबेस प्रबंधन और नेटवर्किंग में उन्नत ज्ञान।" : "Advanced knowledge in software development, database management, and networking.",
        duration: t.hi ? "2 वर्ष" : "2 Years",
        eligibility: t.hi ? "बीसीए/बीएससी (आईटी/सीएस) या समकक्ष।" : "BCA/B.Sc (IT/CS) or equivalent.",
        benefits: t.courses.defaultBenefits
      }
    ]
  }
];

const getTestimonials = (t: any) => [
  {
    name: "Aman Kumar",
    role: t.hi ? "बी.टेक छात्र" : "B.Tech Student",
    content: t.hi ? "बिहार में सबसे अच्छा परामर्श! उन्होंने मुझे सही कॉलेज चुनने में मदद की और पूरी प्रवेश प्रक्रिया में मेरा मार्गदर्शन किया।" : "Best consultancy in Bihar! They helped me choose the right college and guided me through the entire admission process.",
    avatar: "https://picsum.photos/seed/aman/100/100"
  },
  {
    name: "Sneha Kumari",
    role: t.hi ? "बीबीए छात्रा" : "BBA Student",
    content: t.hi ? "मुझे सही मार्गदर्शन मिला, धन्यवाद! शिक्षा सलाह केंद्र की टीम बहुत पेशेवर और सहायक है।" : "I received the right guidance, thank you! The team at Shiksha Salah Kendra is very professional and supportive.",
    avatar: "https://picsum.photos/seed/sneha/100/100"
  }
];

const getFaqData = (t: any) => [
  {
    question: t.hi ? "बिहार स्टूडेंट क्रेडिट कार्ड क्या है?" : "What is Bihar Student Credit Card?",
    answer: t.hi ? "यह बिहार सरकार की एक योजना है जो छात्रों को उच्च शिक्षा के लिए ₹4 लाख तक का शिक्षा ऋण प्रदान करती है। हम आसान प्रक्रिया के लिए पूर्ण मार्गदर्शन प्रदान करते हैं।" : "It is a scheme by the Bihar government providing up to ₹4 lakh education loan to students for higher education. We provide complete guidance for the easy process."
  },
  {
    question: t.hi ? "क्या आप करियर काउंसलिंग के लिए शुल्क लेते हैं?" : "Do you charge for career counseling?",
    answer: t.hi ? "हम छात्रों को उनकी क्षमता समझने और सही रास्ता चुनने में मदद करने के लिए मुफ्त प्रारंभिक करियर मार्गदर्शन प्रदान करते हैं।" : "We offer free initial career guidance to help students understand their potential and choose the right path."
  }
];

const GOOGLE_FORM_URL = "https://forms.gle/18Kq8GgNfRnyrHTK6";

const SuccessChart = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-black/40 rounded-[2rem] border border-white/5 p-8">
      <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
        {/* Grid Lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />
          </pattern>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="400" height="200" fill="url(#grid)" />
        
        {/* Success Line */}
        <motion.path
          d="M 0 180 Q 100 170 200 80 T 400 20"
          fill="none"
          stroke="#A5F3FC"
          strokeWidth="4"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
        {/* Highlight Points */}
        <motion.circle
          cx="200"
          cy="80"
          r="6"
          fill="#A5F3FC"
          filter="url(#glow)"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.circle
          cx="400"
          cy="20"
          r="6"
          fill="#A5F3FC"
          filter="url(#glow)"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 1] }}
          transition={{ duration: 1, delay: 1, repeat: Infinity }}
        />
      </svg>
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <img 
          src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
          alt="" 
          className="w-4 h-4 opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/40">Success Metrics</span>
      </div>
      <div className="absolute bottom-6 right-6">
        <span className="font-mono text-[10px] font-bold text-[#A5F3FC]">98% Admission Rate</span>
      </div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const t = translations[lang];
  
  const [activeCategory, setActiveCategory] = useState<string | null>("engineering");
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const tickerData = getTickerData(t);
  const courseCategories = getCourseCategories(t);
  const testimonials = t.testimonials.data;
  const faqData = t.faq.data;
  const [showCallModal, setShowCallModal] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#020617] text-[#E5E5E5] font-sans selection:bg-[#A5F3FC] selection:text-black overflow-x-hidden">
      <div className="noise" />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#A5F3FC] z-[100] origin-left"
        style={{ scaleX: smoothProgress }}
      />

      {/* Market Ticker */}
      <div className="fixed top-0 w-full z-[60] bg-black/80 backdrop-blur-xl border-b border-white/5 h-10 flex items-center overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...tickerData, ...tickerData].map((item, i) => (
            <div key={i} className="flex items-center gap-4 px-8 border-r border-white/5">
              <span className="font-mono text-[10px] font-bold tracking-widest text-white/40">{item.symbol}</span>
              <span className="font-mono text-[10px] font-bold">{item.price}</span>
              <span className={`font-mono text-[10px] font-bold ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-10 w-full z-50 bg-transparent h-20 flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 w-full flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-[#A5F3FC] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden border-2 border-white/20">
              {/* Use the provided logo here */}
              <img 
                src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
                alt="Shiksha Salah Kendra Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback to icon if image fails
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<svg class="text-black w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-5"/></svg>');
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-tight uppercase leading-none text-[#A5F3FC]">Shiksha Salah Kendra</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-white/40 mt-1">{t.nav.consultancy}</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#A5F3FC]/10 border border-[#A5F3FC]/20">
              <div className="w-1.5 h-1.5 rounded-full bg-[#A5F3FC] animate-pulse" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A5F3FC]">{t.nav.freeGuidance}</span>
            </div>
            {['about', 'courses', 'bscc', 'contact'].map((item) => (
              <a key={item} href={`#${item}`} className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-[#A5F3FC] transition-colors">
                {t.nav[item as keyof typeof t.nav]}
              </a>
            ))}
          </div>
          
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Language Toggle */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
                <button
                  onClick={() => setLang("en")}
                  className={`px-2 sm:px-3 py-1 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-widest transition-all ${
                    lang === "en" ? "bg-[#A5F3FC] text-black" : "text-white/40 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("hi")}
                  className={`px-2 sm:px-3 py-1 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-widest transition-all ${
                    lang === "hi" ? "bg-[#A5F3FC] text-black" : "text-white/40 hover:text-white"
                  }`}
                >
                  हिन्दी
                </button>
              </div>

              <button 
                onClick={() => setShowInquiryModal(true)}
                className="hidden xl:block border border-[#A5F3FC] text-[#A5F3FC] font-black px-6 py-3 rounded-full text-[11px] uppercase tracking-widest hover:bg-[#A5F3FC] hover:text-black transition-all transform active:scale-95"
              >
                {t.inquiry.cta}
              </button>

              <button 
                onClick={() => setShowCallModal(true)}
                className="hidden sm:block bg-[#6366F1] text-white font-black px-8 py-3 rounded-full text-[11px] uppercase tracking-widest hover:bg-[#A5F3FC] hover:text-black transition-all transform active:scale-95"
              >
                {t.nav.callNow}
              </button>
            <button 
              onClick={() => setShowCallModal(true)}
              className="sm:hidden w-10 h-10 bg-[#6366F1] text-white rounded-full flex items-center justify-center hover:bg-[#A5F3FC] hover:text-black transition-all transform active:scale-95"
            >
              <Phone className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="max-w-[1400px] mx-auto text-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-10">
              <div className="w-1.5 h-1.5 rounded-full bg-[#A5F3FC] animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">{t.hero.premier}</span>
            </div>
            
            <h1 className="font-display text-[12vw] lg:text-[10vw] leading-[0.82] uppercase tracking-tighter mb-10">
              {t.hero.title1} <br />
              <span className="text-[#A5F3FC] italic transform -skew-x-12 inline-block">{t.hero.title2} {t.hero.title3}</span> {t.hero.title4}
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg lg:text-xl text-white/40 font-medium leading-relaxed mb-12">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white text-black font-black px-12 py-5 rounded-full text-sm uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-3 group"
              >
                {t.inquiry.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => setShowCallModal(true)}
                className="w-full sm:w-auto bg-[#6366F1] text-white font-black px-12 py-5 rounded-full text-sm uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-3 group"
              >
                {t.nav.callNow}
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <button 
                onClick={() => window.open("https://wa.me/917900191833?text=I%20want%20to%20connect%20for%20career%20guidance", "_blank")}
                className="w-full sm:w-auto border border-[#25D366] text-[#25D366] hover:bg-[#25D366]/5 px-12 py-5 rounded-full text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3"
              >
                {t.hero.whatsapp}
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
            alt="" 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] opacity-[0.03] blur-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#A5F3FC]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-full h-[40vh] bg-gradient-to-t from-[#020617] to-transparent" />
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#A5F3FC]/20 to-transparent rounded-[3rem] border border-white/5 p-12 flex flex-col justify-center relative overflow-hidden">
                <img 
                  src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
                  alt="" 
                  className="absolute -top-10 -right-10 w-64 h-64 opacity-5 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <h3 className="font-display text-5xl uppercase tracking-tighter mb-6">Shiksha Salah Kendra</h3>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  {t.about.description}
                </p>
                <div className="space-y-4">
                  {t.about.points.map((item: string, i: number) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-[#A5F3FC] w-5 h-5" />
                      <span className="text-sm font-bold uppercase tracking-widest text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#A5F3FC]/20 rounded-full blur-3xl" />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.about.mission}</span>
              </div>
              <h2 className="font-display text-6xl lg:text-8xl leading-[0.9] uppercase tracking-tighter mb-10">
                Our <br />
                <span className="text-white/20">{t.about.objective}</span>
              </h2>
              <p className="text-xl text-white/60 font-medium leading-relaxed mb-12">
                {t.about.objectiveText}
              </p>
              <div className="flex gap-6">
                <button className="bg-[#6366F1] text-white font-black px-8 py-4 rounded-full text-[11px] uppercase tracking-widest hover:bg-[#A5F3FC] hover:text-black transition-all">
                  {t.about.contactUs}
                </button>
                <button className="border border-white/10 px-8 py-4 rounded-full text-[11px] uppercase tracking-widest hover:bg-white/5 transition-all">
                  {t.about.learnMore}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-24">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
              <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.whyChoose.tag}</span>
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
            </div>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.9] uppercase tracking-tighter">
              {t.whyChoose.title} <span className="text-white/20">{t.whyChoose.subtitle}</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: t.whyChoose.features[0], icon: Users },
              { title: t.whyChoose.features[1], icon: CheckCircle2 },
              { title: t.whyChoose.features[2], icon: GraduationCap },
              { title: t.whyChoose.features[3], icon: Shield },
              { title: t.whyChoose.features[4], icon: Star }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2rem] bg-white/5 border border-white/5 flex flex-col items-center text-center group hover:border-[#A5F3FC]/30 transition-all"
              >
                <div className="w-12 h-12 bg-[#A5F3FC]/10 rounded-2xl flex items-center justify-center border border-[#A5F3FC]/20 mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="text-[#A5F3FC] w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-tight text-sm">{item.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Stats Section */}
      <section className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-white/5 border border-white/5 p-10 rounded-[2.5rem] flex flex-col justify-between group hover:border-[#A5F3FC]/30 transition-all duration-500"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-[#A5F3FC]/10 rounded-2xl flex items-center justify-center border border-[#A5F3FC]/20">
                <Globe className="text-[#A5F3FC] w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest">{t.stats.globalReach}</span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h3 className="text-6xl font-black tracking-tighter">10,000</h3>
                <span className="text-[#A5F3FC] text-2xl font-black">+</span>
              </div>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">{t.stats.studentsGuided}</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#6366F1] p-10 rounded-[2.5rem] flex flex-col justify-between text-white transition-all duration-500"
          >
            <div className="w-12 h-12 bg-black/10 rounded-2xl flex items-center justify-center border border-black/10">
              <Star className="text-white w-6 h-6 fill-white" />
            </div>
            <div>
              <h3 className="text-6xl font-black tracking-tighter">4.9</h3>
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">{t.stats.studentRating}</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/5 p-10 rounded-[2.5rem] flex flex-col justify-between hover:border-[#A5F3FC]/30 transition-all duration-500"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
              <Shield className="text-white w-6 h-6" />
            </div>
            <div>
              <h3 className="text-6xl font-black tracking-tighter">100%</h3>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">{t.stats.secureAccess}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.courses.tag}</span>
              </div>
              <h2 className="font-display text-6xl lg:text-8xl leading-[0.9] uppercase tracking-tighter">
                {t.courses.title} <br />
                <span className="text-white/20">{t.courses.subtitle}</span>
              </h2>
            </div>
            <p className="text-white/40 text-lg font-medium max-w-md text-right">
              {t.courses.description}
            </p>
          </div>

          <div className="space-y-6">
            {courseCategories.map((category) => (
              <div key={category.id} className="group">
                <button
                  onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
                  className={`w-full p-8 rounded-[2rem] text-left transition-all flex items-center justify-between ${
                    activeCategory === category.id 
                    ? 'bg-[#6366F1] text-white' 
                    : 'bg-white/5 border border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${activeCategory === category.id ? 'bg-black/10 border-black/10' : 'bg-[#A5F3FC]/10 border-[#A5F3FC]/20'}`}>
                      <category.icon className={`w-6 h-6 ${activeCategory === category.id ? 'text-white' : 'text-[#A5F3FC]'}`} />
                    </div>
                    <div>
                      <span className="font-display text-3xl uppercase tracking-tighter block">{category.title}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${activeCategory === category.id ? 'text-white/60' : 'text-white/40'}`}>
                        {category.courses.length} {t.courses.available}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={`w-6 h-6 transition-transform duration-500 ${activeCategory === category.id ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeCategory === category.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 pb-12 px-4 lg:px-8">
                        <p className="text-white/40 text-sm font-medium mb-8 max-w-2xl">{category.description}</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {category.courses.map((course, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              onClick={() => setSelectedCourse(course)}
                              className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group/course relative overflow-hidden"
                            >
                              <div className="absolute top-0 left-0 w-1 h-full bg-[#A5F3FC] scale-y-0 group-hover/course:scale-y-100 transition-transform origin-top" />
                              <h4 className="font-display text-2xl uppercase tracking-tight mb-6 group-hover/course:text-[#A5F3FC] transition-colors leading-tight">{course.name}</h4>
                              <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-3 h-3 text-[#A5F3FC]" />
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{course.duration}</span>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover/course:bg-[#A5F3FC] group-hover/course:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Detail Modal Overlay */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/98 backdrop-blur-2xl p-6 lg:p-12 flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-5xl bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden relative flex flex-col max-h-[90vh]"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#A5F3FC]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="p-8 lg:p-12 border-b border-white/5 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 p-3 flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
                      alt="Logo" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-4xl lg:text-6xl uppercase tracking-tighter leading-none">{selectedCourse.name}</h3>
                    <p className="text-[#A5F3FC] text-[10px] font-bold uppercase tracking-[0.4em] mt-3">{t.courses.specification}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all group"
                >
                  <ChevronDown className="w-6 h-6 text-white/40 group-hover:text-white rotate-90" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 lg:p-12 relative z-10">
                <div className="grid lg:grid-cols-[1.5fr_1fr] gap-16">
                  <div className="space-y-12">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-6">{t.courses.overview}</h4>
                      <p className="text-white/60 text-xl leading-relaxed font-medium">
                        {selectedCourse.detail}
                      </p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-3 mb-4">
                          <Clock className="w-4 h-4 text-[#A5F3FC]" />
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">{t.courses.duration}</p>
                        </div>
                        <p className="text-3xl font-display uppercase tracking-tight text-[#A5F3FC]">{selectedCourse.duration}</p>
                      </div>
                      <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-3 mb-4">
                          <GraduationCap className="w-4 h-4 text-[#A5F3FC]" />
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">{t.courses.eligibility}</p>
                        </div>
                        <p className="text-lg font-bold tracking-tight text-white/80">{selectedCourse.eligibility}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-12">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-6">{t.courses.benefits}</h4>
                      <div className="space-y-4">
                        {(selectedCourse.benefits || t.courses.defaultBenefits).map((benefit: string, i: number) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#A5F3FC]/30 transition-all"
                          >
                            <div className="w-8 h-8 rounded-full bg-[#A5F3FC]/10 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="w-4 h-4 text-[#A5F3FC]" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-white/60">{benefit}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="pt-8 border-t border-white/5">
                      <a 
                        href={GOOGLE_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#6366F1] text-white font-black py-6 rounded-2xl text-sm uppercase tracking-[0.2em] hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 group shadow-2xl shadow-[#6366F1]/20"
                      >
                        {t.inquiry.cta}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Bihar Student Credit Card Section */}
      <section id="bscc" className="py-32 px-6 bg-[#A5F3FC]/5 relative overflow-hidden">
        <img 
          src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
          alt="" 
          className="absolute top-0 right-0 w-96 h-96 opacity-[0.03] translate-x-1/3 -translate-y-1/3 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* BSCC Disclaimer Section */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#A5F3FC]/5 rounded-full blur-[100px]" />
            
            <div className="flex flex-col gap-16">
              <div className="relative w-full">
                <div className="aspect-[2.2/1] rounded-3xl overflow-hidden border border-white/10 bg-black/40">
                  <img 
                    src="https://i.postimg.cc/jqQtwTwz/In-Shot-20260408-001717649.jpg" 
                    alt="BSCC Info" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#6366F1] text-white px-6 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-2xl z-10">
                  Official Info
                </div>
              </div>
              
              <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start relative z-10">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                    <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.bscc.disclaimer.title}</span>
                  </div>
                  
                  <p className="text-xl text-white font-bold leading-relaxed">
                    {t.bscc.disclaimer.intro}
                  </p>
                </div>
                
                <div>
                  <div className="grid sm:grid-cols-2 gap-6 mb-12">
                    {t.bscc.disclaimer.points.map((point: string, i: number) => (
                      <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                        <AlertTriangle className="text-[#A5F3FC] w-5 h-5 shrink-0" />
                        <p className="text-sm text-white/60 font-medium leading-snug">{point}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-[#A5F3FC]/5 border border-[#A5F3FC]/20 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#A5F3FC]/20 flex items-center justify-center shrink-0">
                      <span className="text-lg">📲</span>
                    </div>
                    <div>
                      <p className="text-sm text-white/80 font-bold uppercase tracking-widest mb-2">Final Note</p>
                      <p className="text-white/40 text-sm leading-relaxed">{t.bscc.disclaimer.finalNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-white/5 rounded-[4rem] border border-white/5 p-12 lg:p-24 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#A5F3FC]/5 to-transparent" />
            <img 
              src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
              alt="" 
              className="absolute -bottom-20 -left-20 w-[600px] h-[600px] opacity-[0.02] pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
              <div className="relative">
                <div className="aspect-square rounded-[3rem] overflow-hidden border-4 border-[#A5F3FC]/20">
                  <img 
                    src="https://i.ibb.co/LdqQMtMH/founder.jpg" 
                    alt="Founder" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-[#6366F1] text-white p-8 rounded-3xl">
                  <p className="font-display text-2xl uppercase tracking-tighter">Founder</p>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                  <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.founder.tag}</span>
                </div>
                <h2 className="font-display text-6xl uppercase tracking-tighter mb-8">{t.founder.title}</h2>
                <p className="text-[#A5F3FC] font-bold uppercase tracking-widest text-sm mb-10">{t.founder.role}</p>
                <div className="text-xl lg:text-2xl font-display text-white/80 leading-relaxed mb-12 whitespace-pre-line">
                  {t.founder.quote}
                </div>
                <div className="flex gap-6">
                  <button 
                    onClick={() => window.open("https://www.instagram.com/shikshasalahkendra?igsh=MTNlamJwZnU5eGRpNg==", "_blank")}
                    className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all"
                  >
                    <Instagram className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => window.open("https://www.youtube.com/@shikshasalahkendra", "_blank")}
                    className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all"
                  >
                    <Youtube className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Section */}
      <section className="py-40 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-24">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
              <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.testimonials.tag}</span>
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
            </div>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.9] uppercase tracking-tighter">
              Student <span className="text-white/20">Success</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[3rem] bg-white/5 border border-white/5 relative group"
              >
                <Quote className="absolute top-10 right-10 w-12 h-12 text-[#A5F3FC]/10 group-hover:text-[#A5F3FC]/20 transition-colors" />
                <div className="flex items-center gap-4 mb-8">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-2xl object-cover border border-white/10" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold uppercase tracking-tight">{t.name}</h4>
                    <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold">{t.role}</p>
                  </div>
                </div>
                <p className="text-white/60 font-medium leading-relaxed italic">"{t.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-40 px-6 bg-white/[0.01]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
              <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.faq.tag}</span>
              <div className="h-[1px] w-12 bg-[#A5F3FC]" />
            </div>
            <h2 className="font-display text-6xl lg:text-8xl leading-[0.9] uppercase tracking-tighter">
              Common <span className="text-white/20">Queries</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div 
                key={i}
                className={`rounded-[2rem] border transition-all duration-500 overflow-hidden ${activeFaq === i ? 'bg-white/5 border-white/10' : 'bg-transparent border-white/5 hover:border-white/10'}`}
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-10 py-8 flex items-center justify-between text-left"
                >
                  <span className="text-xl font-bold uppercase tracking-tight">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${activeFaq === i ? 'rotate-180 text-[#A5F3FC]' : 'text-white/20'}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-10 pb-10 text-white/40 font-medium leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white/5 rounded-[3rem] border border-white/5 p-12 lg:p-20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#25D366]/10 rounded-full blur-[100px]" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#25D366]/10 rounded-2xl flex items-center justify-center border border-[#25D366]/20 mb-8">
                  <MessageSquare className="text-[#25D366] w-8 h-8" />
                </div>
                <h2 className="font-display text-5xl uppercase tracking-tighter mb-6">Join Our <br /><span className="text-[#25D366]">WhatsApp Group</span></h2>
                <p className="text-white/60 text-lg mb-10">Get instant updates, admission alerts, and career guidance directly on your phone. Join our community of students and experts.</p>
                <ul className="space-y-4 mb-12">
                  {["Instant Updates", "Admission Alerts", "Direct Expert Access", "Peer Community"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white/40">
                      <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => window.open("https://chat.whatsapp.com/LqeLlAqJh5vEpspFGiPQdl?mode=gi_t", "_blank")}
                    className="flex-1 bg-[#25D366] text-black font-black py-6 rounded-2xl text-sm uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3"
                  >
                    {t.contact.whatsappButton}
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => window.open("https://wa.me/917900191833?text=I%20want%20to%20connect%20for%20career%20guidance", "_blank")}
                    className="flex-1 bg-white/10 text-white font-black py-6 rounded-2xl text-sm uppercase tracking-widest hover:bg-[#25D366] hover:text-black transition-all flex items-center justify-center gap-3 border border-white/10"
                  >
                    {t.contact.directWhatsapp}
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-[3rem] border border-white/5 p-12 lg:p-20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#A5F3FC]/10 rounded-full blur-[100px]" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#A5F3FC]/10 rounded-2xl flex items-center justify-center border border-[#A5F3FC]/20 mb-8">
                  <Phone className="text-[#A5F3FC] w-8 h-8" />
                </div>
                <h2 className="font-display text-5xl uppercase tracking-tighter mb-6">Direct <br /><span className="text-[#A5F3FC]">Consultation</span></h2>
                <p className="text-white/60 text-lg mb-10">{t.contact.directDesc}</p>
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-[#A5F3FC]/10 flex items-center justify-center">
                      <Phone className="text-[#A5F3FC] w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">{t.contact.callUs}</p>
                      <p className="text-xl font-bold tracking-tight text-white">+91 79001 91833 / 94714 11405</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-[#A5F3FC]/10 flex items-center justify-center">
                      <Mail className="text-[#A5F3FC] w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">{t.contact.emailUs}</p>
                      <p className="text-xl font-bold tracking-tight text-white">shikshasalahkendra@gmail.com</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCallModal(true)}
                  className="w-full bg-[#6366F1] text-white font-black py-6 rounded-2xl text-sm uppercase tracking-widest hover:bg-[#A5F3FC] hover:text-black transition-all flex items-center justify-center gap-3"
                >
                  {t.contact.callNow}
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.location.tag}</span>
              </div>
              <h2 className="font-display text-6xl uppercase tracking-tighter mb-8">{t.location.title} <br /><span className="text-white/20">{t.location.subtitle}</span></h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                    <MapPin className="text-[#A5F3FC] w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight mb-2">{t.location.officeTitle}</h4>
                    <p className="text-white/40 leading-relaxed">{t.location.address}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                    <Clock className="text-[#A5F3FC] w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight mb-2">{t.location.hoursTitle}</h4>
                    <p className="text-white/40 leading-relaxed">{t.location.hours}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[500px] rounded-[3rem] overflow-hidden border border-white/5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.4123456789!2d84.9123456789!3d26.6541234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993356666666667%3A0x6666666666666666!2sChandmari%2C%20Motihari%2C%20Bihar!5e0!3m2!1sen!2sin!4v1711438616000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Section */}
      <section id="inquiry" className="py-40 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#A5F3FC]/50 to-transparent" />
        
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#A5F3FC]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#A5F3FC]/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-[#A5F3FC]" />
                <span className="text-[#A5F3FC] font-mono text-[10px] font-bold uppercase tracking-[0.4em]">{t.inquiry.tag}</span>
                <div className="h-[1px] w-12 bg-[#A5F3FC]" />
              </div>
              
              <h2 className="font-display text-6xl lg:text-[10vw] leading-[0.82] uppercase tracking-tighter mb-12">
                {t.inquiry.title} <br />
                <span className="text-[#A5F3FC] italic transform -skew-x-12 inline-block">{t.inquiry.subtitle}</span>
              </h2>
              
              <p className="text-xl lg:text-2xl text-white/40 font-medium leading-relaxed mb-16 max-w-2xl mx-auto">
                {t.inquiry.desc}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <button 
                  onClick={() => window.open(GOOGLE_FORM_URL, "_blank")}
                  className="w-full sm:w-auto bg-[#6366F1] text-white font-black px-16 py-6 rounded-full text-lg uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-4 group"
                >
                  {t.inquiry.submit}
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </button>
                
                <div className="flex items-center gap-4 px-8 py-4 rounded-full bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Experts Online Now</span>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-3 gap-12 mt-24">
                {[
                  { icon: GraduationCap, title: "Expert Guidance", desc: "Personalized career mapping" },
                  { icon: Shield, title: "Secure Admission", desc: "Direct support for top colleges" },
                  { icon: Zap, title: "Fast Process", desc: "24-hour response time" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mb-6">
                      <item.icon className="text-[#A5F3FC] w-8 h-8" />
                    </div>
                    <h4 className="font-bold uppercase tracking-tight text-sm mb-2">{item.title}</h4>
                    <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#A5F3FC]/50 bg-white">
                  <img 
                    src="https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "https://i.postimg.cc/25Fnh4N2/file-00000000f00471fa8e0bf893d0143a83.png";
                    }}
                  />
                </div>
                <span className="font-display text-2xl uppercase tracking-tighter text-[#A5F3FC]">Shiksha Salah Kendra</span>
              </div>
              <p className="text-white/40 text-lg font-medium leading-relaxed max-w-md mb-10">
                {t.footer.description}
              </p>
              <div className="flex gap-6">
                <button 
                  onClick={() => window.open("https://www.instagram.com/shikshasalahkendra?igsh=MTNlamJwZnU5eGRpNg==", "_blank")}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#A5F3FC] hover:text-black transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => window.open("https://www.youtube.com/@shikshasalahkendra", "_blank")}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#A5F3FC] hover:text-black transition-all"
                >
                  <Youtube className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => window.open("https://wa.me/917900191833?text=I%20want%20to%20connect%20for%20career%20guidance", "_blank")}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#A5F3FC] hover:text-black transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h4 className="font-bold uppercase tracking-widest text-[10px] text-[#A5F3FC] mb-8">{t.footer.quickLinks}</h4>
                <ul className="space-y-4">
                  {['about', 'courses', 'bscc', 'contact'].map((item) => (
                    <li key={item}>
                      <a href={`#${item}`} className="text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                        {t.nav[item as keyof typeof t.nav]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-[10px] text-[#A5F3FC] mb-8">{t.footer.contactUs}</h4>
                <ul className="space-y-4">
                  <li className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#A5F3FC]" />
                    +91 79001 91833 / 94714 11405
                  </li>
                  <li className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#A5F3FC]" />
                    shikshasalahkendra@gmail.com
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
              {t.footer.copyright}
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Call Selection Modal */}
      <AnimatePresence>
        {showCallModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCallModal(false)}
            className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white/5 border border-white/10 rounded-[3rem] p-10 relative overflow-hidden cursor-default"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366F1]/10 rounded-full blur-[60px]" />
              
              <button 
                onClick={() => setShowCallModal(false)}
                className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#6366F1]/10 rounded-2xl flex items-center justify-center border border-[#6366F1]/20 mb-8">
                  <Phone className="text-[#6366F1] w-8 h-8" />
                </div>
                
                <h3 className="font-display text-4xl uppercase tracking-tighter mb-4">Select <span className="text-[#6366F1]">Number</span></h3>
                <p className="text-white/40 font-medium mb-10">Choose a number to connect with our experts directly.</p>

                <div className="space-y-4">
                  <button 
                    onClick={() => window.location.href = "tel:7900191833"}
                    className="w-full p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#6366F1]/50 transition-all text-left flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#6366F1] mb-1">Er. Raj Raushan Singh</p>
                      <p className="text-xl font-bold tracking-tight text-white">+91 79001 91833</p>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-[#6366F1] transition-colors" />
                  </button>

                  <button 
                    onClick={() => window.location.href = "tel:9471411405"}
                    className="w-full p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#6366F1]/50 transition-all text-left flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#6366F1] mb-1">Inquiry Number</p>
                      <p className="text-xl font-bold tracking-tight text-white">+91 94714 11405</p>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-[#6366F1] transition-colors" />
                  </button>

                  <button 
                    onClick={() => setShowCallModal(false)}
                    className="w-full py-4 text-white/40 hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Styles for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
