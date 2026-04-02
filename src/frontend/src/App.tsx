import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Clock,
  Globe,
  Mail,
  Menu,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  useContactInfo,
  useCrystalProducts,
  useTestimonials,
} from "./hooks/useQueries";
import { type Lang, translations } from "./translations";

// ─── Data ──────────────────────────────────────────────────────────────────

const _FALLBACK_SERVICES = [
  {
    icon: "🤲",
    name: "Reiki (Dr. Usui Reiki, Durga Reiki, Karuna Reiki)",
    description:
      "Pradnya Chavan – Grand Master Crystal Reiki Healer. I provide holistic healing sessions using Reiki energy, crystals, and sound frequencies. These sessions combine Reiki, crystals, and sound healing to rapidly cleanse energy and promote mental peace, emotional balance, and energy.",
    details: [
      "Crystal Reiki Healing",
      "Sound Healing & Frequency Therapy",
      "Aura & Chakras and Energy Balancing",
      "Chakra Clearing and Alignment",
      "Provides Deep Relaxation and Emotional Release and Mental Peace and Clarity",
      "Increases Energy Levels",
    ],
    sections: [
      {
        title: "🌺 Services: Reiki + Sound Healing + Crystals",
        items: [
          "✔ Crystal Reiki Healing",
          "✔ Sound Healing & Frequency Therapy",
          "✔ Aura & Chakras and Energy Balancing",
          "✔ Chakra Clearing and Alignment",
          "✔ Provides Deep Relaxation and Emotional Release and Mental Peace and Clarity",
          "✔ Increases Energy Levels",
        ],
      },
      {
        title: "What is Reiki?",
        body: "Reiki is an alternative and complementary healing method that channels life-force energy. When energy blocks occur in the body, physical, mental, or emotional imbalances can occur. Reiki helps to release these blockages and balance the body and mind.",
        items: [],
      },
      {
        title: "🌟 Key Benefits — Client Experiences at the End of a Session",
        items: [
          "🌱 1. Faster Healing and Energy Boost — Crystals amplify Reiki energy, speeding recovery and increasing vitality.",
          "🧘 2. Deep Relaxation and Stress Relief — Calms the mind, reduces anxiety, and induces a deep meditative state.",
          "🔆 3. Chakra Balancing and Alignment — Special crystals help unblock and balance the seven main chakras.",
          "💖 4. Physical and Emotional Relief — Improvements in sleep, headaches, fatigue, and muscle tension. Emotional stability and self-love also increase.",
          "🔔 5. Sound Healing — Tibetan singing bowls, bells, and frequency sounds calm the mind and reset energy.",
        ],
      },
      {
        title: "Important Notes",
        items: [
          "🌀 Each session is customized to the individual's needs, as each person's energy is different.",
          "🔒 All sessions are completely confidential.",
          "⚠️ This is a complementary healing method and not a substitute for medical treatment. A doctor's consultation is essential for any serious illness.",
        ],
      },
    ],
    duration: "45–60 min",
    mode: "Online",
  },
  {
    icon: "🔮",
    name: "Akashic Records Reading",
    description:
      "Master Pradnya Chavan – Akashic Records Reader and Soul Guidance Practitioner. I help you understand your soul's patterns, life challenges, and purpose with grounded spiritual guidance and clarity.",
    details: [
      "What are the Akashic Records? – An energetic field containing information about the soul's journey, life patterns, and experiences over time",
      "Helps you understand why certain areas of your life seem blocked, repetitive, or stuck",
      "Readings focus on clarity, awareness, and practical guidance rather than superstition",
      "Soul's purpose",
      "Karmic patterns",
      "Ancestors' emotional/energy blockages",
      "Recurring issues in current life",
      "Spiritual guidance",
      "It's a combination of intuition, prayer, and energy work",
      "Pattern recognition",
      "Understanding energy blockages",
      "Prayer, cord cutting, and forgiveness work",
      "Healing intentions for yourself and your children's lineage",
      "Understanding life patterns and challenges",
      "Emotional and energetic clarity",
      "Understanding soul's purpose and direction",
      "Better decision-making and peace of mind",
      "All sessions are completely confidential",
    ],
    duration: "60 min",
    mode: "Online",
  },
  {
    icon: "🌟",
    name: "Tarot Card Reading",
    description:
      "Professional Tarot Card Reading & Life Guidance — Divine Tarot Guidance for Your Life Path 🔮",
    sections: [
      {
        title: "Areas of Guidance",
        items: [
          "✨ Love, marriage & relationship guidance",
          "✨ Career, business & financial insights",
          "✨ Emotional and mental clarity",
          "✨ Future guidance and decision support",
          "✨ Yes/No tarot answers",
          "✨ Spiritual growth & soul guidance",
        ],
      },
      {
        title: "Session Details",
        items: [
          "🔒 100% confidential sessions",
          "📞 Online & phone sessions available",
        ],
      },
    ],
    details: [
      "Love, marriage & relationship guidance",
      "Career, business & financial insights",
      "Future guidance and decision support",
    ],
    duration: "30–45 min",
    mode: "Online",
  },
  {
    icon: "🌈",
    name: "Aura Reading & Energy Healing",
    description:
      "The aura is a subtle energy field surrounding the body that provides insight into a person's thoughts, feelings, mental state, and health. Aura Reading provides guidance on a person's personality, emotional state, and spiritual balance by understanding the colors and patterns of this energy.",
    sections: [
      {
        title: "🔮 Meaning of Aura",
        body: "Aura means halo, beam of light, or aura. It is considered a symbol of energy between the soul and the body.",
        items: [],
      },
      {
        title: "🎨 Aura Colors & Meaning",
        items: [
          "🔴 Red – Physical strength, energy, courage, and enthusiasm",
          "🟠 Orange – Creativity, happiness, and confidence",
          "🔵 Blue – Peace, clear thinking, and good communication",
          "🟢 Green – Healing energy, balance, and compassion",
          "🟡 Yellow – Happiness, creativity, and intelligence",
          "🟣 Purple – Spiritual awakening, intuition, and wisdom",
        ],
      },
      {
        title: "🌈 What does Aura Scanning Reveal?",
        items: [
          "🔹 A person's Root Cause – The true energy level underlying life's problems",
          "🔹 The influence of Negative Energy / Negative Patterns",
          "🔹 Eye-sight or external energy influences (Energy Influence)",
          "🔹 Recurring energy patterns underlying problems",
          "🔹 Identifying blockages and energy imbalances in chakras",
          "🔹 Identifying karmic cords and energy blockages",
          "🔹 A clear intention is set for the session",
          "🔹 Analysis of the mental, emotional, and spiritual state",
        ],
      },
      {
        title: "Session Details",
        items: [
          "🔒 All sessions are completely confidential",
          "⏱ Duration: 60 minutes",
          "📞 Mode: Call / Zoom Online",
          "💰 Energy Exchange: ₹3,500",
        ],
      },
    ],
    details: [
      "Aura Colors interpretation",
      "Root cause energy analysis",
      "Chakra blockage identification",
      "Karmic cord detection",
      "Mental, emotional & spiritual state analysis",
    ],
    duration: "60 min",
    mode: "Call / Zoom Online",
    price: "₹3,500",
  },
  {
    icon: "🌿",
    name: "Lama Fera",
    description:
      "Lama Fera Healing is an ancient energy healing method that originated thousands of years ago in the Himalayas, created by Buddhist monks. 'Lama' means guru or spiritual teacher. 'Fera' means a healing method that calms and eases the journey of life and death. The healing energy of Lord Buddha is transmitted by the healer to the client. The mantras and symbols used operate at high frequencies, removing negative energy at a deep level.",
    details: [
      "Clears, charges, protects, and balances the body, aura, and office by removing negative energy",
      "Removes obstacles and maintains balance in relationships, marriage, emotional, financial, and business",
      "Relief from mental stress, anxiety, and emotional distress",
      "Relief from pain caused by chronic illness",
      "Improves relationships, marriage, and emotional balance",
      "Helps release ancestral and karmic patterns",
      "Helps remove black magic, hypnotism, witchcraft, and negative spirit energy",
      "Balances the chakras and brings happiness",
      "A clear intention is set for the session",
      "Improves energy patterns of recurring problems in life",
      "💫 Aura reading helps us determine how much Lama Fera we need",
      "🌀 Each session is customized to the individual's needs, as each person's energy is different",
      "🔒 All sessions are completely confidential",
      "⚠️ Lama Fera healing is a form of energetic and spiritual support. It is not a substitute for medical treatment, but provides effective support for mental, emotional, and energetic balance.",
    ],
    duration: "45–60 min",
    mode: "Online",
  },
  {
    icon: "🧿",
    name: "Pendulum Dowsing",
    description:
      "Pendulum Dowsing is a divination and energy balancing method that uses a weighted object (a pendulum) suspended from a thread or chain. It helps connect with the subconscious mind, find answers to questions, locate lost items, and identify energy imbalances in the body or space.",
    details: [
      "🔹 Guidance for important questions in your life",
      "🔹 Assistance and clarity in making informed decisions",
      "🔹 Guidance in finding lost items or direction",
      "🔹 Chakra balancing and identifying energy blockages",
      "🔹 Vastu and space energy analysis",
      "🔹 Suggestion of the right crystal, color, or remedy for your energy",
      "🔹 Guidance in personal and spiritual growth",
      "🔹 Yes/No Pendulum dowsing answers and many more questions",
      "🔒 100% confidential sessions",
      "📞 Online & phone sessions available",
    ],
    duration: "30–45 min",
    mode: "Online",
  },
  {
    icon: "🔔",
    name: "Sound Therapy",
    description:
      "Sound healing is a holistic therapy in which sound vibrations are transmitted through the body using specialized instruments to promote healing and deep relaxation. Sound waves penetrate the skin and body tissues, balancing the body and mind.",
    sections: [
      {
        title: "🧠 The Relationship Between Body and Frequency",
        items: [
          "Every organ, system, and cell in our body has a specific natural frequency.",
          "When sound of the correct frequency reaches the body, it resonates with the body, creating balance.",
          "Sound affects the brain's neurotransmitters and can shift brain waves from Beta (Stress Mode) → Alpha (Relax Mode) → Theta (Deep Healing & Meditation Mode)",
        ],
      },
      {
        title: "💎 Crystal Singing Bowls and Vibrational Healing",
        body: "When a crystal singing bowl is played, its sound vibrations are considered vibrational medicine. It treats the body as an energy field and helps promote relaxation and balancing at the cellular level.",
        items: [],
      },
      {
        title: "🌈 Theory of Vibrational Medicine",
        items: [
          "Illness and imbalance are believed to be caused by blockages in energy channels (meridians).",
          "These channels feed our energy centers (chakras).",
          "Sound vibrations help release these blockages and improve energy flow.",
        ],
      },
      {
        title: "🔔 Special Effects of Singing Crystal Bowls",
        items: [
          "The resonant frequency of crystal bowls helps to easily align the body.",
          "It brings the body and mind into deep peace and balance.",
          "Many people experience a meditative state during a session.",
        ],
      },
      {
        title: "🌺 Reiki + Sound Healing + Crystals",
        items: [
          "Clearing and alignment of the chakras",
          "Energy balancing",
          "Deep relaxation",
          "Emotional release and mental peace",
          "👉 Together, Reiki and sound healing rapidly cleanse and balance energy.",
        ],
      },
      {
        title: "Important Note",
        items: [
          "⚠️ Sound healing is a complementary therapy and not a substitute for medical treatment. A doctor's consultation is necessary for any serious health concerns.",
        ],
      },
    ],
    details: [
      "Deep relaxation through sound vibrations",
      "Balancing body and mind",
      "Healing through frequency and crystal bowls",
      "Brain wave shifting: Beta → Alpha → Theta",
      "Chakra clearing and alignment",
    ],
    duration: "45–60 min",
    mode: "Online",
  },
  {
    icon: "🔱",
    name: "Energy Healing Session",
    description:
      "Energy healing helps release negative vibrations and restore harmony between the mind, body and spirit.",
    details: [
      "Emotional healing",
      "Stress relief",
      "Energy balancing",
      "Spiritual alignment",
    ],
    duration: "45–60 min",
    mode: "Online",
  },
];

const FALLBACK_PRODUCTS = [
  {
    name: "All-in-One Crystal Bracelet",
    description:
      "Multiple healing crystals for love, protection, abundance, and balance.",
    price: "₹999",
    image: "/assets/generated/all-in-one-bracelet.dim_800x800.jpg",
  },
  {
    name: "Protection Rotation Bracelet",
    description:
      "Shields your aura from negative energies with powerful protective stones.",
    price: "₹799",
    image: "/assets/generated/protection-rotation-bracelet.dim_800x800.jpg",
  },
  {
    name: "7 Chakra Bracelet",
    description:
      "Seven crystals aligned to balance and activate all your chakras.",
    price: "₹899",
    image: "/assets/generated/7-chakra-bracelet.dim_800x800.jpg",
  },
  {
    name: "Rose Quartz Bracelet",
    description:
      "Opens the heart chakra to attract love, self-care, and compassion.",
    price: "₹699",
    image: "/assets/generated/rose-quartz-bracelet.dim_800x800.jpg",
  },
];

const _FALLBACK_TESTIMONIALS = [
  {
    quote: "The reading gave me clarity about my life path.",
    name: "Sneha R.",
    role: "Mumbai",
  },
  {
    quote: "The healing session left me feeling calm and light.",
    name: "Priya M.",
    role: "Pune",
  },
  {
    quote: "Pragya's guidance helped me understand my situation more deeply.",
    name: "Anjali S.",
    role: "Bangalore",
  },
];

function getServicesData(lang: Lang) {
  const t = (key: keyof typeof translations.en): string =>
    translations[lang][key];
  return [
    {
      icon: "🤲",
      name: t("svc_reiki"),
      description: t("svc_reiki_desc"),
      details: [
        lang === "hi" ? "✔ क्रिस्टल रेकी हीलिंग" : "Crystal Reiki Healing",
        lang === "hi"
          ? "✔ साउंड हीलिंग & फ्रीक्वेंसी थेरेपी"
          : "Sound Healing & Frequency Therapy",
        lang === "hi"
          ? "✔ आभा और चक्र और ऊर्जा संतुलन"
          : "Aura & Chakras and Energy Balancing",
        lang === "hi"
          ? "✔ चक्र क्लियरिंग और अलाइनमेंट"
          : "Chakra Clearing and Alignment",
        lang === "hi"
          ? "✔ गहरी शिथिलता और भावनात्मक मुक्ति और मानसिक शांति प्रदान करता है"
          : "Provides Deep Relaxation and Emotional Release and Mental Peace and Clarity",
        lang === "hi" ? "✔ ऊर्जा स्तर बढ़ाता है" : "Increases Energy Levels",
      ],
      sections: [
        {
          title: t("svc_reiki_sec1_title"),
          items:
            lang === "hi"
              ? [
                  "✔ क्रिस्टल रेकी हीलिंग",
                  "✔ साउंड हीलिंग & फ्रीक्वेंसी थेरेपी",
                  "✔ आभा और चक्र और ऊर्जा संतुलन",
                  "✔ चक्र क्लियरिंग और अलाइनमेंट",
                  "✔ गहरी शिथिलता और भावनात्मक मुक्ति और मानसिक शांति प्रदान करता है",
                  "✔ ऊर्जा स्तर बढ़ाता है",
                ]
              : [
                  "✔ Crystal Reiki Healing",
                  "✔ Sound Healing & Frequency Therapy",
                  "✔ Aura & Chakras and Energy Balancing",
                  "✔ Chakra Clearing and Alignment",
                  "✔ Provides Deep Relaxation and Emotional Release and Mental Peace and Clarity",
                  "✔ Increases Energy Levels",
                ],
        },
        {
          title: t("svc_reiki_sec2_title"),
          body: t("svc_reiki_sec2_body"),
          items: [],
        },
        {
          title: t("svc_reiki_sec3_title"),
          items:
            lang === "hi"
              ? [
                  "🌱 1. तेज़ उपचार और ऊर्जा वृद्धि — क्रिस्टल रेकी ऊर्जा को बढ़ाते हैं, स्वास्थ्य लाभ तेज़ करते हैं।",
                  "🧘 2. गहरी शिथिलता और तनाव राहत — मन को शांत करता है, चिंता कम करता है।",
                  "🔆 3. चक्र संतुलन और अलाइनमेंट — विशेष क्रिस्टल सातों मुख्य चक्रों को अनब्लॉक करते हैं।",
                  "💖 4. शारीरिक और भावनात्मक राहत — नींद, सिरदर्द, थकान में सुधार। भावनात्मक स्थिरता बढ़ती है।",
                  "🔔 5. साउंड हीलिंग — तिब्बती सिंगिंग बाउल्स, घंटियां मन को शांत करती हैं।",
                ]
              : [
                  "🌱 1. Faster Healing and Energy Boost — Crystals amplify Reiki energy, speeding recovery and increasing vitality.",
                  "🧘 2. Deep Relaxation and Stress Relief — Calms the mind, reduces anxiety, and induces a deep meditative state.",
                  "🔆 3. Chakra Balancing and Alignment — Special crystals help unblock and balance the seven main chakras.",
                  "💖 4. Physical and Emotional Relief — Improvements in sleep, headaches, fatigue, and muscle tension. Emotional stability and self-love also increase.",
                  "🔔 5. Sound Healing — Tibetan singing bowls, bells, and frequency sounds calm the mind and reset energy.",
                ],
        },
        {
          title: t("svc_reiki_sec4_title"),
          items:
            lang === "hi"
              ? [
                  "🌀 प्रत्येक सत्र व्यक्ति की जरूरतों के अनुसार अनुकूलित है।",
                  "🔒 सभी सत्र पूर्णतः गोपनीय हैं।",
                  "⚠️ यह एक पूरक उपचार पद्धति है और चिकित्सा उपचार का विकल्प नहीं है।",
                ]
              : [
                  "🌀 Each session is customized to the individual's needs, as each person's energy is different.",
                  "🔒 All sessions are completely confidential.",
                  "⚠️ This is a complementary healing method and not a substitute for medical treatment. A doctor's consultation is essential for any serious illness.",
                ],
        },
      ],
      duration: "45–60 min",
      mode: "Online",
    },
    {
      icon: "🔮",
      name: t("svc_akashic"),
      description: t("svc_akashic_desc"),
      details:
        lang === "hi"
          ? [
              "आकाशिक रिकॉर्ड क्या हैं? – आत्मा की यात्रा, जीवन पैटर्न और अनुभवों की जानकारी वाला ऊर्जात्मक क्षेत्र",
              "समझने में मदद करता है कि जीवन के कुछ क्षेत्र क्यों अवरुद्ध, दोहरावदार या अटके हुए लगते हैं",
              "रीडिंग स्पष्टता, जागरूकता और व्यावहारिक मार्गदर्शन पर केंद्रित है",
              "आत्मा का उद्देश्य",
              "कार्मिक पैटर्न",
              "पूर्वजों की भावनात्मक/ऊर्जा रुकावटें",
              "वर्तमान जीवन में आवर्ती समस्याएं",
              "आध्यात्मिक मार्गदर्शन",
              "यह अंतर्ज्ञान, प्रार्थना और ऊर्जा कार्य का संयोजन है",
              "पैटर्न पहचान",
              "ऊर्जा अवरोधों को समझना",
              "प्रार्थना, कॉर्ड कटिंग और क्षमा कार्य",
              "आपके और आपके बच्चों की वंशावली के लिए उपचार इरादे",
              "जीवन पैटर्न और चुनौतियों को समझना",
              "भावनात्मक और ऊर्जात्मक स्पष्टता",
              "आत्मा के उद्देश्य और दिशा को समझना",
              "बेहतर निर्णय लेना और मन की शांति",
              "सभी सत्र पूर्णतः गोपनीय हैं",
            ]
          : [
              "What are the Akashic Records? – An energetic field containing information about the soul's journey, life patterns, and experiences over time",
              "Helps you understand why certain areas of your life seem blocked, repetitive, or stuck",
              "Readings focus on clarity, awareness, and practical guidance rather than superstition",
              "Soul's purpose",
              "Karmic patterns",
              "Ancestors' emotional/energy blockages",
              "Recurring issues in current life",
              "Spiritual guidance",
              "It's a combination of intuition, prayer, and energy work",
              "Pattern recognition",
              "Understanding energy blockages",
              "Prayer, cord cutting, and forgiveness work",
              "Healing intentions for yourself and your children's lineage",
              "Understanding life patterns and challenges",
              "Emotional and energetic clarity",
              "Understanding soul's purpose and direction",
              "Better decision-making and peace of mind",
              "All sessions are completely confidential",
            ],
      duration: "60 min",
      mode: "Online",
    },
    {
      icon: "🌟",
      name: t("svc_tarot"),
      description: t("svc_tarot_desc"),
      sections: [
        {
          title: t("svc_tarot_sec1_title"),
          items:
            lang === "hi"
              ? [
                  "✨ प्रेम, विवाह और रिश्तों का मार्गदर्शन",
                  "✨ करियर, व्यवसाय और वित्तीय अंतर्दृष्टि",
                  "✨ भावनात्मक और मानसिक स्पष्टता",
                  "✨ भविष्य का मार्गदर्शन और निर्णय समर्थन",
                  "✨ हां/नहीं टैरो उत्तर",
                  "✨ आध्यात्मिक विकास और आत्मा मार्गदर्शन",
                ]
              : [
                  "✨ Love, marriage & relationship guidance",
                  "✨ Career, business & financial insights",
                  "✨ Emotional and mental clarity",
                  "✨ Future guidance and decision support",
                  "✨ Yes/No tarot answers",
                  "✨ Spiritual growth & soul guidance",
                ],
        },
        {
          title: t("svc_tarot_sec2_title"),
          items:
            lang === "hi"
              ? ["🔒 100% गोपनीय सत्र", "📞 ओनलाइन और फ़ोन सत्र उपलब्ध"]
              : [
                  "🔒 100% confidential sessions",
                  "📞 Online & phone sessions available",
                ],
        },
      ],
      details:
        lang === "hi"
          ? [
              "प्रेम, विवाह और रिश्तों का मार्गदर्शन",
              "करियर, व्यवसाय और वित्तीय अंतर्दृष्टि",
              "भविष्य का मार्गदर्शन और निर्णय समर्थन",
            ]
          : [
              "Love, marriage & relationship guidance",
              "Career, business & financial insights",
              "Future guidance and decision support",
            ],
      duration: "30–45 min",
      mode: "Online",
    },
    {
      icon: "🌈",
      name: t("svc_aura"),
      description: t("svc_aura_desc"),
      sections: [
        {
          title: t("svc_aura_sec1_title"),
          body: t("svc_aura_sec1_body"),
          items: [],
        },
        {
          title: t("svc_aura_sec2_title"),
          items:
            lang === "hi"
              ? [
                  "🔴 लाल – शारीरिक शक्ति, ऊर्जा, साहस और उत्साह",
                  "🟠 नारंगी – रचनात्मकता, खुशी और आत्मविश्वास",
                  "🔵 नीला – शांति, स्पष्ट सोच और अच्छा संचार",
                  "🟢 हरा – उपचार ऊर्जा, संतुलन और करुणा",
                  "🟡 पीला – खुशी, रचनात्मकता और बुद्धिमत्ता",
                  "🟣 बैंगनी – आध्यात्मिक जागृति, अंतर्ज्ञान और ज्ञान",
                ]
              : [
                  "🔴 Red – Physical strength, energy, courage, and enthusiasm",
                  "🟠 Orange – Creativity, happiness, and confidence",
                  "🔵 Blue – Peace, clear thinking, and good communication",
                  "🟢 Green – Healing energy, balance, and compassion",
                  "🟡 Yellow – Happiness, creativity, and intelligence",
                  "🟣 Purple – Spiritual awakening, intuition, and wisdom",
                ],
        },
        {
          title: t("svc_aura_sec3_title"),
          items:
            lang === "hi"
              ? [
                  "🔹 व्यक्ति का मूल कारण – जीवन की समस्याओं के पीछे की सच्ची ऊर्जा",
                  "🔹 नकारात्मक ऊर्जा / नकारात्मक पैटर्न का प्रभाव",
                  "🔹 नज़र या बाहरी ऊर्जा प्रभाव",
                  "🔹 समस्याओं के पीछे आवर्ती ऊर्जा पैटर्न",
                  "🔹 चक्रों में अवरोध और ऊर्जा असंतुलन की पहचान",
                  "🔹 कार्मिक कॉर्ड और ऊर्जा अवरोधों की पहचान",
                  "🔹 सत्र के लिए एक स्पष्ट इरादा निर्धारित किया जाता है",
                  "🔹 मानसिक, भावनात्मक और आध्यात्मिक स्थिति का विश्लेषण",
                ]
              : [
                  "🔹 A person's Root Cause – The true energy level underlying life's problems",
                  "🔹 The influence of Negative Energy / Negative Patterns",
                  "🔹 Eye-sight or external energy influences (Energy Influence)",
                  "🔹 Recurring energy patterns underlying problems",
                  "🔹 Identifying blockages and energy imbalances in chakras",
                  "🔹 Identifying karmic cords and energy blockages",
                  "🔹 A clear intention is set for the session",
                  "🔹 Analysis of the mental, emotional, and spiritual state",
                ],
        },
        {
          title: t("svc_aura_sec4_title"),
          items:
            lang === "hi"
              ? [
                  "🔒 सभी सत्र पूर्णतः गोपनीय हैं",
                  "⏱ अवधि: 60 मिनट",
                  "📞 मोड: कॉल / ज़ूम ओनलाइन",
                  "💰 ऊर्जा विनिमय: ₹3,500",
                ]
              : [
                  "🔒 All sessions are completely confidential",
                  "⏱ Duration: 60 minutes",
                  "📞 Mode: Call / Zoom Online",
                  "💰 Energy Exchange: ₹3,500",
                ],
        },
      ],
      details:
        lang === "hi"
          ? [
              "आभा रंगों की व्याख्या",
              "मूल कारण ऊर्जा विश्लेषण",
              "चक्र अवरोध पहचान",
              "कार्मिक कॉर्ड पहचान",
              "मानसिक, भावनात्मक और आध्यात्मिक स्थिति विश्लेषण",
            ]
          : [
              "Aura Colors interpretation",
              "Root cause energy analysis",
              "Chakra blockage identification",
              "Karmic cord detection",
              "Mental, emotional & spiritual state analysis",
            ],
      duration: "60 min",
      mode: "Online",
      price: "₹3,500",
    },
    {
      icon: "🌿",
      name: t("svc_lama"),
      description: t("svc_lama_desc"),
      details:
        lang === "hi"
          ? [
              "1️⃣ नकारात्मक ऊर्जा हटाकर शरीर, आभा और कार्यालय को साफ, चार्ज, सुरक्षित और संतुलित करता है।",
              "2️⃣ रिश्तों, विवाह, भावनात्मक, वित्तीय और व्यावसायिक बाधाओं को दूर करता है।",
              "3️⃣ मानसिक तनाव, चिंता और भावनात्मक संकट।",
              "4️⃣ पुरानी बीमारी से होने वाले दर्द से राहत।",
              "5️⃣ रिश्तों, विवाह और भावनात्मक संतुलन में सुधार।",
              "6️⃣ पैतृक और कार्मिक पैटर्न को मुक्त करने में मदद करता है।",
              "7️⃣ काला जादू, सम्मोहन, जादू-टोना और नकारात्मक आत्मा ऊर्जा को दूर करने में मदद करता है।",
              "8️⃣ चक्रों को संतुलित करता है और खुशी लाता है।",
              "9️⃣ सत्र के लिए एक स्पष्ट इरादा निर्धारित किया जाता है।",
              "🔟 जीवन की आवर्ती समस्याओं के ऊर्जा पैटर्न में सुधार करता है।",
              "💫 आभा रीडिंग यह निर्धारित करने में मदद करती है कि हमें कितनी लामा फेरा की आवश्यकता है।",
              "🌀 प्रत्येक सत्र व्यक्ति की जरूरतों के अनुसार अनुकूलित है।",
              "🔒 सभी सत्र पूर्णतः गोपनीय हैं।",
              "⚠️ लामा फेरा हीलिंग ऊर्जात्मक और आध्यात्मिक समर्थन का एक रूप है।",
            ]
          : [
              "Clears, charges, protects, and balances the body, aura, and office by removing negative energy",
              "Removes obstacles and maintains balance in relationships, marriage, emotional, financial, and business",
              "Relief from mental stress, anxiety, and emotional distress",
              "Relief from pain caused by chronic illness",
              "Improves relationships, marriage, and emotional balance",
              "Helps release ancestral and karmic patterns",
              "Helps remove black magic, hypnotism, witchcraft, and negative spirit energy",
              "Balances the chakras and brings happiness",
              "A clear intention is set for the session",
              "Improves energy patterns of recurring problems in life",
              "💫 Aura reading helps us determine how much Lama Fera we need",
              "🌀 Each session is customized to the individual's needs, as each person's energy is different",
              "🔒 All sessions are completely confidential",
              "⚠️ Lama Fera healing is a form of energetic and spiritual support. It is not a substitute for medical treatment, but provides effective support for mental, emotional, and energetic balance.",
            ],
      duration: "45–60 min",
      mode: "Online",
    },
    {
      icon: "🧿",
      name: t("svc_pendulum"),
      description: t("svc_pendulum_desc"),
      details:
        lang === "hi"
          ? [
              "🔹 जीवन के महत्वपूर्ण सवालों के लिए मार्गदर्शन",
              "🔹 सूचित निर्णय लेने में सहायता और स्पष्टता",
              "🔹 खोई हुई वस्तुओं या दिशा खोजने में मार्गदर्शन",
              "🔹 चक्र संतुलन और ऊर्जा अवरोधों की पहचान",
              "🔹 वास्तु और स्थान ऊर्जा विश्लेषण",
              "🔹 आपकी ऊर्जा के लिए सही क्रिस्टल, रंग या उपाय का सुझाव",
              "🔹 व्यक्तिगत और आध्यात्मिक विकास में मार्गदर्शन",
              "🔹 हां/नहीं पेंडुलम उत्तर और कई और प्रश्न",
              "🔒 100% गोपनीय सत्र",
              "📞 ओनलाइन और फ़ोन सत्र उपलब्ध",
            ]
          : [
              "🔹 Guidance for important questions in your life",
              "🔹 Assistance and clarity in making informed decisions",
              "🔹 Guidance in finding lost items or direction",
              "🔹 Chakra balancing and identifying energy blockages",
              "🔹 Vastu and space energy analysis",
              "🔹 Suggestion of the right crystal, color, or remedy for your energy",
              "🔹 Guidance in personal and spiritual growth",
              "🔹 Yes/No Pendulum dowsing answers and many more questions",
              "🔒 100% confidential sessions",
              "📞 Online & phone sessions available",
            ],
      duration: "30–45 min",
      mode: "Online",
    },
    {
      icon: "🔔",
      name: t("svc_sound"),
      description: t("svc_sound_desc"),
      sections: [
        {
          title: t("svc_sound_sec1_title"),
          items:
            lang === "hi"
              ? [
                  "• हमारे शरीर के प्रत्येक अंग, सिस्टम और कोशिका की एक विशिष्ट प्राकृतिक आवृत्ति होती है।",
                  "• जब सही आवृत्ति की ध्वनि शरीर तक पहुंचती है, तो यह शरीर के साथ अनुनाद करती है।",
                  "• ध्वनि मस्तिष्क के न्यूरोट्रांसमीटर को प्रभावित करती है: बीटा (तनाव) → अल्फा (आराम) → थीटा (गहरी हीलिंग)",
                ]
              : [
                  "Every organ, system, and cell in our body has a specific natural frequency.",
                  "When sound of the correct frequency reaches the body, it resonates with the body, creating balance.",
                  "Sound affects the brain's neurotransmitters and can shift brain waves from Beta (Stress Mode) → Alpha (Relax Mode) → Theta (Deep Healing & Meditation Mode)",
                ],
        },
        {
          title: t("svc_sound_sec2_title"),
          body:
            lang === "hi"
              ? "जब क्रिस्टल सिंगिंग बाउल बजाया जाता है, तो इसके ध्वनि कंपन को वाइब्रेशनल मेडिसिन माना जाता है।"
              : "When a crystal singing bowl is played, its sound vibrations are considered vibrational medicine. It treats the body as an energy field and helps promote relaxation and balancing at the cellular level.",
          items: [],
        },
        {
          title: t("svc_sound_sec3_title"),
          items:
            lang === "hi"
              ? [
                  "• बीमारी और असंतुलन ऊर्जा चैनलों (मेरिडियन) में अवरोध के कारण होते हैं।",
                  "• ये चैनल हमारे ऊर्जा केंद्रों (चक्रों) को पोषित करते हैं।",
                  "• ध्वनि कंपन इन अवरोधों को दूर करने में मदद करते हैं।",
                ]
              : [
                  "Illness and imbalance are believed to be caused by blockages in energy channels (meridians).",
                  "These channels feed our energy centers (chakras).",
                  "Sound vibrations help release these blockages and improve energy flow.",
                ],
        },
        {
          title: t("svc_sound_sec4_title"),
          items:
            lang === "hi"
              ? [
                  "• क्रिस्टल बाउल्स की अनुनाद आवृत्ति शरीर को आसानी से संरेखित करने में मदद करती है।",
                  "• यह शरीर और मन को गहरी शांति और संतुलन में लाता है।",
                  "• कई लोग सत्र के दौरान ध्यान की अवस्था का अनुभव करते हैं।",
                ]
              : [
                  "The resonant frequency of crystal bowls helps to easily align the body.",
                  "It brings the body and mind into deep peace and balance.",
                  "Many people experience a meditative state during a session.",
                ],
        },
        {
          title: t("svc_sound_sec5_title"),
          items:
            lang === "hi"
              ? [
                  "• चक्रों की सफाई और संरेखण",
                  "• ऊर्जा संतुलन",
                  "• गहरी शिथिलता",
                  "• भावनात्मक मुक्ति और मानसिक शांति",
                  "👉 रेकी और साउंड हीलिंग मिलकर ऊर्जा को तेज़ी से साफ और संतुलित करते हैं।",
                  "⚠️ साउंड हीलिंग एक पूरक चिकित्सा है और चिकित्सा उपचार का विकल्प नहीं है।",
                ]
              : [
                  "Clearing and alignment of the chakras",
                  "Energy balancing",
                  "Deep relaxation",
                  "Emotional release and mental peace",
                  "👉 Together, Reiki and sound healing rapidly cleanse and balance energy.",
                  "⚠️ Sound healing is a complementary therapy and not a substitute for medical treatment. A doctor's consultation is necessary for any serious health concerns.",
                ],
        },
      ],
      details:
        lang === "hi"
          ? [
              "ध्वनि कंपन के माध्यम से गहरी शिथिलता",
              "शरीर और मन का संतुलन",
              "आवृत्ति और क्रिस्टल बाउल्स के माध्यम से उपचार",
              "मस्तिष्क तरंग परिवर्तन: बीटा → अल्फा → थीटा",
              "चक्र सफाई और संरेखण",
            ]
          : [
              "Deep relaxation through sound vibrations",
              "Balancing body and mind",
              "Healing through frequency and crystal bowls",
              "Brain wave shifting: Beta → Alpha → Theta",
              "Chakra clearing and alignment",
            ],
      duration: "45–60 min",
      mode: "Online",
    },
    {
      icon: "🔱",
      name: lang === "hi" ? "ऊर्जा उपचार सत्र" : "Energy Healing Session",
      description:
        lang === "hi"
          ? "ऊर्जा उपचार नकारात्मक कंपनों को मुक्त करने और मन, शरीर और आत्मा के बीच सामंजस्य बहाल करने में मदद करता है।"
          : "Energy healing helps release negative vibrations and restore harmony between the mind, body and spirit.",
      details:
        lang === "hi"
          ? ["भावनात्मक उपचार", "तनाव राहत", "ऊर्जा संतुलन", "आध्यात्मिक संरेखण"]
          : [
              "Emotional healing",
              "Stress relief",
              "Energy balancing",
              "Spiritual alignment",
            ],
      duration: "45–60 min",
      mode: "Online",
    },
  ];
}

function getTestimonialsData(lang: Lang) {
  const t = (key: keyof typeof translations.en): string =>
    translations[lang][key];
  return [
    {
      quote: t("testimonial_1_quote"),
      name: t("testimonial_1_name"),
      role: t("testimonial_1_role"),
    },
    {
      quote: t("testimonial_2_quote"),
      name: t("testimonial_2_name"),
      role: t("testimonial_2_role"),
    },
    {
      quote: t("testimonial_3_quote"),
      name: t("testimonial_3_name"),
      role: t("testimonial_3_role"),
    },
  ];
}

function getNavLinks(t: (k: keyof typeof translations.en) => string) {
  return [
    { label: t("nav_home"), href: "#hero" },
    { label: t("nav_about"), href: "#about" },
    { label: t("nav_services"), href: "#services" },
    { label: t("nav_shop"), href: "#shop" },
    { label: t("nav_inspiration"), href: "#inspiration" },
    { label: t("nav_testimonials"), href: "#testimonials" },
    { label: t("nav_booking"), href: "#booking" },
    { label: t("nav_contact"), href: "#contact" },
  ];
}

// ─── Animations ────────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const STARS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  top: `${(i * 17 + 3) % 100}%`,
  left: `${(i * 23 + 7) % 100}%`,
  size: ((i % 3) + 1) * 1.2,
  duration: `${2.5 + (i % 5) * 0.7}s`,
  delay: `${(i * 0.19) % 4}s`,
  maxOpacity: 0.15 + (i % 4) * 0.08,
}));

const DRIFT_ORBS = [
  {
    id: 0,
    top: "15%",
    left: "8%",
    size: 50,
    duration: "65s",
    delay: "0s",
    dx: 40,
    dy: 30,
  },
  {
    id: 1,
    top: "70%",
    left: "15%",
    size: 35,
    duration: "80s",
    delay: "10s",
    dx: -30,
    dy: -40,
  },
  {
    id: 2,
    top: "30%",
    left: "80%",
    size: 60,
    duration: "70s",
    delay: "5s",
    dx: -50,
    dy: 20,
  },
  {
    id: 3,
    top: "80%",
    left: "75%",
    size: 25,
    duration: "90s",
    delay: "20s",
    dx: 35,
    dy: -25,
  },
  {
    id: 4,
    top: "50%",
    left: "45%",
    size: 45,
    duration: "75s",
    delay: "15s",
    dx: -20,
    dy: 50,
  },
  {
    id: 5,
    top: "10%",
    left: "60%",
    size: 30,
    duration: "85s",
    delay: "8s",
    dx: 25,
    dy: -35,
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function getServiceImage(name: string): string {
  const n = name.toLowerCase();
  // English keywords
  if (n.includes("akashic") || n.includes("आकाशिक"))
    return "/assets/uploads/whatsapp_image_2026-03-14_at_3.02.02_pm-019d2425-1435-74fd-b693-39b644badb8e-1.jpeg";
  if (n.includes("tarot") || n.includes("टैरो"))
    return "/assets/generated/intuitive-reading.dim_800x600.jpg";
  if (n.includes("aura") || n.includes("आभा"))
    return "/assets/generated/aura-reading-healing.dim_800x600.jpg";
  if (n.includes("pendulum") || n.includes("पेंडुलम"))
    return "/assets/generated/pendulum-dowsing.dim_800x600.jpg";
  if (n.includes("lama fera") || n.includes("lama") || n.includes("लामा"))
    return "/assets/uploads/whatsapp_image_2026-03-14_at_3.02.01_pm-019d2435-2822-73e5-9ea0-0a2dc62836be-1.jpeg";
  if (n.includes("sound") || n.includes("साउंड"))
    return "/assets/uploads/whatsapp_image_2026-03-14_at_3.02.01_pm_2-019d2865-c278-74e2-8628-c3c365ba1969-1.jpeg";
  if (n.includes("crystal") || n.includes("क्रिस्टल"))
    return "/assets/generated/crystal-healing-session.dim_800x600.jpg";
  if (n.includes("reiki") || n.includes("रेकी"))
    return "/assets/generated/energy-healing.dim_800x600.jpg";
  if (n.includes("energy") || n.includes("ऊर्जा"))
    return "/assets/generated/energy-healing.dim_800x600.jpg";
  return "/assets/uploads/whatsapp_image_2026-03-14_at_3.02.01_pm-019d2435-2822-73e5-9ea0-0a2dc62836be-1.jpeg";
}

// ─── Scroll Progress Bar ───────────────────────────────────────────────────

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        zIndex: 60,
        background: "oklch(0.78 0.15 75 / 0.15)",
      }}
    >
      <motion.div
        style={{
          height: "100%",
          background:
            "linear-gradient(90deg, oklch(0.62 0.12 75), oklch(0.72 0.14 68), oklch(0.62 0.12 75))",
          boxShadow: "0 0 8px oklch(0.62 0.12 75 / 0.7)",
          transformOrigin: "left",
          scaleX: progress,
        }}
      />
    </div>
  );
}

// ─── Section Heading ───────────────────────────────────────────────────────

function SectionHeading({
  children,
  subtitle,
  align = "center",
  subtitleColor,
  titleColor,
}: {
  children: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  subtitleColor?: string;
  titleColor?: string;
}) {
  return (
    <div className={`mb-14 ${align === "center" ? "text-center" : ""}`}>
      <div className={`relative inline-block ${align === "center" ? "" : ""}`}>
        <h2
          className="section-title text-4xl md:text-5xl mb-4"
          style={titleColor ? { color: titleColor } : {}}
        >
          {children}
        </h2>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          style={{
            display: "block",
            height: "2px",
            width: "60px",
            background: "oklch(0.62 0.12 75)",
            borderRadius: "2px",
            transformOrigin: "left",
            margin: align === "center" ? "0 auto 1rem" : "0 0 1rem",
            boxShadow: "0 0 8px oklch(0.62 0.12 75 / 0.5)",
          }}
        />
      </div>
      {subtitle && (
        <p
          className="subtitle-text text-lg"
          style={{ color: subtitleColor ?? "#e2d8f8", fontWeight: 700 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── 3D Tilt Card ─────────────────────────────────────────────────────────

function TiltCard({
  children,
  className,
  style,
  "data-ocid": dataOcid,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  "data-ocid"?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    rotateX.set(-dy * 8);
    rotateY.set(dx * 8);
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    shineX.set(50);
    shineY.set(50);
  };

  const shineBackground = useTransform(
    [shineX, shineY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, oklch(1 0 0 / 0.18) 0%, transparent 60%)`,
  );

  return (
    <motion.div
      ref={cardRef}
      className={className}
      data-ocid={dataOcid}
      style={{
        ...style,
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 800,
        transformStyle: "preserve-3d",
        position: "relative",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: shineBackground,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </motion.div>
  );
}

// ─── Scroll Reveal Hook ────────────────────────────────────────────────────

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── App ───────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState<Lang>("en");
  const t = (key: keyof typeof translations.en): string =>
    translations[language][key];
  const navLinks = getNavLinks(t);
  const [selectedService, setSelectedService] = useState<
    ReturnType<typeof getServicesData>[0] | null
  >(null);

  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const orb1X = useSpring(useTransform(heroMouseX, [-1, 1], [-30, 30]), {
    stiffness: 80,
    damping: 20,
  });
  const orb1Y = useSpring(useTransform(heroMouseY, [-1, 1], [-20, 20]), {
    stiffness: 80,
    damping: 20,
  });
  const orb2X = useSpring(useTransform(heroMouseX, [-1, 1], [20, -20]), {
    stiffness: 60,
    damping: 25,
  });
  const orb2Y = useSpring(useTransform(heroMouseY, [-1, 1], [15, -15]), {
    stiffness: 60,
    damping: 25,
  });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    heroMouseX.set(nx);
    heroMouseY.set(ny);
  };

  const { data: products } = useCrystalProducts();
  const { data: testimonials } = useTestimonials();
  useContactInfo();

  const displayServices = getServicesData(language);
  const displayProducts =
    products && products.length > 0
      ? products.map((p, i) => ({
          ...p,
          image: FALLBACK_PRODUCTS[i]?.image ?? "",
        }))
      : FALLBACK_PRODUCTS;
  const langTestimonials = getTestimonialsData(language);
  const displayTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials.map((_, i) => langTestimonials[i] ?? langTestimonials[0])
      : langTestimonials;

  const whatsappNumber = "8779191599";
  const whatsappUrl = `https://wa.me/91${whatsappNumber}`;

  const openWhatsApp = (msg?: string) => {
    const text = msg ? `?text=${encodeURIComponent(msg)}` : "";
    window.open(`${whatsappUrl}${text}`, "_blank");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const aboutRef = useScrollReveal();

  return (
    <div className="min-h-screen bg-background font-body">
      <ScrollProgressBar />

      {/* ── STICKY NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? "glass-nav shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "#e2d8f8", fontWeight: 700 }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#f5c518";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#c4b5e8";
                }}
              >
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              className="btn-gold ml-2 text-sm px-5"
              onClick={() =>
                openWhatsApp("Hi! I'd like to book a healing session.")
              }
              data-ocid="nav.primary_button"
            >
              {t("nav_book_now")}
            </Button>
            {/* Language Toggle */}
            <button
              type="button"
              data-ocid="nav.toggle"
              onClick={() => setLanguage((l) => (l === "en" ? "hi" : "en"))}
              className="ml-3 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-300"
              style={{
                background:
                  language === "hi"
                    ? "oklch(0.62 0.12 75)"
                    : "oklch(0.18 0.06 295)",
                color: language === "hi" ? "#0d0b2b" : "oklch(0.85 0.12 68)",
                border: "1.5px solid oklch(0.62 0.12 75 / 0.6)",
                letterSpacing: "0.05em",
                cursor: "pointer",
              }}
              aria-label="Toggle language"
            >
              <span style={{ opacity: language === "en" ? 1 : 0.55 }}>EN</span>
              <span style={{ opacity: 0.5, fontSize: "0.65rem" }}>⇄</span>
              <span style={{ opacity: language === "hi" ? 1 : 0.55 }}>हिं</span>
            </button>
          </nav>

          <div className="lg:hidden flex items-center gap-2">
            {/* Language Toggle - Mobile visible */}
            <button
              type="button"
              data-ocid="nav.toggle"
              onClick={() => setLanguage((l) => (l === "en" ? "hi" : "en"))}
              className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-all duration-300"
              style={{
                background:
                  language === "hi"
                    ? "oklch(0.62 0.12 75)"
                    : "oklch(0.18 0.06 295)",
                color: language === "hi" ? "#0d0b2b" : "oklch(0.85 0.12 68)",
                border: "1.5px solid oklch(0.62 0.12 75 / 0.6)",
                letterSpacing: "0.05em",
                cursor: "pointer",
              }}
              aria-label="Toggle language"
            >
              <span style={{ opacity: language === "en" ? 1 : 0.55 }}>EN</span>
              <span style={{ opacity: 0.5, fontSize: "0.6rem" }}>⇄</span>
              <span style={{ opacity: language === "hi" ? 1 : 0.55 }}>हिं</span>
            </button>
            <button
              type="button"
              className="p-2 rounded-md"
              style={{ color: "#d4c8f0" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-nav lg:hidden border-t"
              style={{ borderColor: "rgba(200,160,255,0.15)" }}
            >
              <div className="container mx-auto px-6 py-5 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    data-ocid="nav.link"
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium gold-text"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  className="btn-gold w-full mt-2"
                  onClick={() => {
                    openWhatsApp("Hi! I'd like to book a healing session.");
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.primary_button"
                >
                  {t("nav_book_now")}
                </Button>
                {/* Language Toggle Mobile */}
                <button
                  type="button"
                  data-ocid="nav.toggle"
                  onClick={() => {
                    setLanguage((l) => (l === "en" ? "hi" : "en"));
                    setMobileOpen(false);
                  }}
                  className="w-full mt-1 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold transition-all duration-300"
                  style={{
                    background:
                      language === "hi"
                        ? "oklch(0.62 0.12 75)"
                        : "oklch(0.18 0.06 295)",
                    color:
                      language === "hi" ? "#0d0b2b" : "oklch(0.85 0.12 68)",
                    border: "1.5px solid oklch(0.62 0.12 75 / 0.6)",
                  }}
                  aria-label="Toggle language"
                >
                  <span style={{ opacity: language === "en" ? 1 : 0.55 }}>
                    EN
                  </span>
                  <span style={{ opacity: 0.5 }}>⇄</span>
                  <span style={{ opacity: language === "hi" ? 1 : 0.55 }}>
                    हिं
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ══════════════════════════════════════════════════
          HERO — Left-aligned text + Right floating portrait
      ══════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #0d0b2b 0%, #1a0938 40%, #0b1642 70%, #100829 100%)",
        }}
        onMouseMove={handleHeroMouseMove}
      >
        {/* Twinkling stars */}
        {STARS.map((star) => (
          <span
            key={star.id}
            className="star-particle"
            style={
              {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                "--duration": star.duration,
                "--delay": star.delay,
                "--max-opacity": star.maxOpacity,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Drifting ethereal orbs */}
        {DRIFT_ORBS.map((orb) => (
          <span
            key={orb.id}
            className="drift-orb"
            style={
              {
                top: orb.top,
                left: orb.left,
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                animationDuration: orb.duration,
                animationDelay: orb.delay,
                "--dx": `${orb.dx}px`,
                "--dy": `${orb.dy}px`,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Parallax glow orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "oklch(0.68 0.12 75 / 0.18)",
            filter: "blur(80px)",
            x: orb1X,
            y: orb1Y,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: "oklch(0.70 0.10 295 / 0.22)",
            filter: "blur(60px)",
            x: orb2X,
            y: orb2Y,
          }}
        />

        {/* Hero bg image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-cosmic.dim_1920x1080.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.12,
          }}
        />

        {/* Two-column layout */}
        <div className="relative z-10 w-full container mx-auto px-6 pt-24 pb-16">
          <div className="flex justify-center min-h-[80vh] items-center">
            {/* Centered hero text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="flex flex-col justify-center items-center text-center max-w-3xl mx-auto"
            >
              <motion.div variants={fadeUp} className="mb-8">
                <img
                  src="/assets/uploads/photo-2026-03-24-15-13-19-019d2416-994e-7425-8d9a-47b55df0eb5c-1.jpg"
                  alt="Universal Energy Logo"
                  className="mx-auto"
                  style={{
                    maxWidth: "420px",
                    width: "90%",
                    filter:
                      "drop-shadow(0 0 32px rgba(245,197,24,0.45)) drop-shadow(0 0 8px rgba(160,120,255,0.3))",
                  }}
                />
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl font-bold mb-6"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  color: "#ffffff",
                  fontWeight: 700,
                }}
              >
                {t("hero_tagline")}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-base md:text-lg max-w-2xl mb-4 leading-relaxed"
                style={{ color: "#e2d8f8", fontWeight: 700 }}
              >
                At Universal Energy, we believe that every soul has a unique
                vibration and purpose. Through intuitive guidance and energy
                healing, we help you reconnect with your inner knowing and
                restore balance in your life.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-base max-w-2xl mb-3 leading-relaxed"
                style={{ color: "#e2d8f8", fontWeight: 700 }}
              >
                {t("hero_subtitle")}
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-sm mb-8 italic"
                style={{ color: "#86efac" }}
              >
                {t("hero_worldwide")}
              </motion.p>

              <motion.div
                variants={stagger}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.div
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    size="lg"
                    className="btn-gold text-base px-10"
                    onClick={() =>
                      openWhatsApp("Hi! I'd like to book a healing session.")
                    }
                    data-ocid="hero.primary_button"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    {t("hero_book_session")}
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-12">
                <a href="#about" aria-label="Scroll down">
                  <ChevronDown className="h-8 w-8 animate-bounce gold-text opacity-100" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          ABOUT — 2-col with vertical timeline modalities
      ══════════════════════════════════════════════════ */}
      <section
        id="about"
        className="py-24 px-4"
        style={{ background: "#0d0b2b" }}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
          >
            {/* LEFT — Photo + bio */}
            <motion.div variants={fadeUp}>
              <div
                ref={aboutRef}
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.8s ease",
                }}
              >
                <div className="relative mb-8">
                  <div
                    className="absolute -inset-3 rounded-full animate-pulse-glow pointer-events-none"
                    style={{
                      background: "rgba(245,197,24,0.1)",
                      filter: "blur(20px)",
                    }}
                  />
                  <div
                    className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4"
                    style={{ borderColor: "rgba(245,197,24,0.4)" }}
                  >
                    <img
                      src="/assets/uploads/whatsapp_image_2026-03-14_at_2.56.08_pm-019d1e21-38d5-7098-8cd9-5146920fe69e-1.jpeg"
                      alt="Pradnya N. Chavan"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full text-sm font-semibold text-center whitespace-nowrap"
                    style={{
                      background: "oklch(0.78 0.15 75)",
                      color: "#0d0b2b",
                    }}
                  >
                    Pradnya N. Chavan
                  </div>
                </div>

                <p className="text-sm uppercase tracking-[0.3em] mb-3 sage-text font-medium mt-6">
                  {t("about_label")}
                </p>
                <h2 className="section-title text-3xl md:text-4xl mb-5">
                  {t("about_heading")}
                </h2>
                <p
                  className="leading-relaxed mb-3"
                  style={{ color: "#e2d8f8", fontWeight: 700 }}
                >
                  {t("about_intro")}
                </p>
                <p
                  className="leading-relaxed mb-3"
                  style={{ color: "#e2d8f8", fontWeight: 700 }}
                >
                  {t("about_bio1")}
                </p>
                <p
                  className="leading-relaxed mb-6"
                  style={{ color: "#e2d8f8", fontWeight: 700 }}
                >
                  {t("about_bio2")}
                </p>
                <Button
                  className="btn-gold"
                  onClick={() =>
                    openWhatsApp(
                      "Hi Pradnya! I'd like to know more about your healing work.",
                    )
                  }
                  data-ocid="about.primary_button"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  {t("about_connect")}
                </Button>
              </div>
            </motion.div>

            {/* RIGHT — Vertical timeline of modalities */}
            <motion.div variants={fadeUp}>
              <p className="text-sm uppercase tracking-[0.3em] mb-3 sage-text font-medium">
                {t("about_modalities_label")}
              </p>
              <h3
                className="font-display text-2xl font-semibold mb-8 underline-gold"
                style={{ color: "#f0e6ff" }}
              >
                {t("about_modalities_heading")}
              </h3>

              {/* Vertical timeline */}
              <div className="relative">
                {/* Center spine line */}
                <div
                  className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
                  style={{
                    background:
                      "linear-gradient(to bottom, oklch(0.68 0.12 75 / 0.3), oklch(0.68 0.12 75 / 0.05))",
                  }}
                />

                {[
                  t("mod_1"),
                  t("mod_2"),
                  t("mod_3"),
                  t("mod_4"),
                  t("mod_5"),
                  t("mod_6"),
                  t("mod_7"),
                  t("mod_8"),
                  t("mod_9"),
                  t("mod_10"),
                  t("mod_11"),
                ].map((tool, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <motion.div
                      key={tool}
                      initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.07 }}
                      className={`relative flex items-center mb-5 ${
                        isLeft
                          ? "justify-end pr-[54%]"
                          : "justify-start pl-[54%]"
                      }`}
                    >
                      {/* Dot on spine */}
                      <div
                        className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 z-10"
                        style={{
                          background: "oklch(0.12 0.05 295)",
                          borderColor: "oklch(0.62 0.12 75)",
                          boxShadow: "0 0 6px oklch(0.62 0.12 75 / 0.5)",
                        }}
                      />
                      {/* Content chip */}
                      <motion.div
                        whileHover={{
                          scale: 1.08,
                          boxShadow: "0 0 14px oklch(0.78 0.15 75 / 0.4)",
                        }}
                        className="px-3 py-2 rounded-xl text-xs font-semibold leading-snug max-w-[140px] text-center cursor-default"
                        style={{
                          background:
                            idx % 3 === 0
                              ? "oklch(0.16 0.06 295)"
                              : idx % 3 === 1
                                ? "oklch(0.16 0.06 145)"
                                : "oklch(0.16 0.06 295)",
                          color:
                            idx % 3 === 0
                              ? "oklch(0.78 0.12 68)"
                              : idx % 3 === 1
                                ? "oklch(0.72 0.12 145)"
                                : "oklch(0.78 0.12 295)",
                          boxShadow: "0 2px 10px oklch(0.0 0.0 0 / 0.4)",
                          transition: "all 0.2s ease",
                        }}
                      >
                        ✔ {tool}
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SERVICES — Alternating feature rows
      ══════════════════════════════════════════════════ */}
      <section
        id="services"
        className="py-24 px-4"
        style={{ background: "#120a30" }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading subtitle={t("services_subtitle")}>
                {t("services_heading")}
              </SectionHeading>
            </motion.div>

            <div className="space-y-16">
              {displayServices.map((service, i) => {
                const imageLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="service-row-card grid grid-cols-1 md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                    style={{
                      background: "oklch(0.13 0.05 295)",
                      border: "1.5px solid rgba(255,255,255,0.55)",
                      transition:
                        "box-shadow 0.3s ease, border-color 0.3s ease",
                    }}
                    data-ocid={`services.item.${i + 1}`}
                    onClick={() => setSelectedService(service)}
                    whileHover={{
                      y: -4,
                      boxShadow:
                        "0 16px 48px oklch(0.55 0.08 75 / 0.18), 0 0 0 2px rgba(255,255,255,0.25)",
                    }}
                  >
                    {/* Image */}
                    <div
                      className={`relative overflow-hidden ${
                        imageLeft ? "md:order-1" : "md:order-2"
                      }`}
                      style={{ minHeight: "280px" }}
                    >
                      <img
                        src={getServiceImage(service.name)}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ position: "absolute", inset: 0 }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/generated/chakra-alignment.dim_800x600.jpg";
                        }}
                      />
                      {/* Gradient overlay */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background: imageLeft
                            ? "linear-gradient(to right, transparent 60%, oklch(1.0 0.005 80) 100%)"
                            : "linear-gradient(to left, transparent 60%, oklch(1.0 0.005 80) 100%)",
                        }}
                      />
                      <div
                        className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: "oklch(0.62 0.12 75)",
                          color: "white",
                        }}
                      >
                        {t("service_tap")}
                      </div>
                    </div>

                    {/* Text */}
                    <div
                      className={`flex flex-col justify-center p-8 service-text-box ${
                        imageLeft ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <h3
                        className="font-display text-xl font-bold mb-3 underline-gold"
                        style={{ color: "oklch(0.92 0.04 80)" }}
                      >
                        {service.name}
                      </h3>
                      <p
                        className="text-sm leading-relaxed mb-4"
                        style={{ color: "oklch(0.88 0.02 80)" }}
                      >
                        {service.description}
                      </p>
                      <ul className="space-y-1.5 mb-5">
                        {service.details.slice(0, 3).map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2 text-xs"
                            style={{ color: "oklch(0.84 0.02 80)" }}
                          >
                            <span className="mt-0.5 flex-shrink-0 gold-text">
                              ✦
                            </span>
                            {d}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          className="text-xs px-3 py-1 rounded-full flex items-center gap-1"
                          style={{
                            background: "oklch(0.16 0.06 295)",
                            color: "oklch(0.85 0.12 68)",
                          }}
                        >
                          <Clock className="h-3 w-3" />
                          {service.duration}
                        </Badge>
                        <Badge
                          className="text-xs px-3 py-1 rounded-full flex items-center gap-1"
                          style={{
                            background: "oklch(0.16 0.06 145)",
                            color: "oklch(0.82 0.12 145)",
                          }}
                        >
                          <Globe className="h-3 w-3" />
                          {service.mode}
                        </Badge>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICE DETAIL MODAL ── */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            data-ocid="services.modal"
          >
            <div
              className="absolute inset-0"
              style={{ background: "oklch(0.1 0.02 55 / 0.75)" }}
            />
            <motion.div
              className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "oklch(0.13 0.05 295)" }}
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: "220px" }}
              >
                <img
                  src={getServiceImage(selectedService.name)}
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/generated/chakra-alignment.dim_800x600.jpg";
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, oklch(0.15 0.04 55 / 0.55) 100%)",
                  }}
                />
                <span className="absolute top-4 left-4 text-3xl drop-shadow">
                  {selectedService.icon}
                </span>
                <button
                  type="button"
                  className="absolute top-3 right-3 rounded-full p-1.5 flex items-center justify-center"
                  style={{
                    background: "oklch(0.12 0.02 55 / 0.5)",
                    color: "white",
                  }}
                  onClick={() => setSelectedService(null)}
                  data-ocid="services.close_button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <h3
                  className="font-display text-2xl font-semibold mb-2 underline-gold"
                  style={{ color: "#f0e6ff" }}
                >
                  {selectedService.name}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "oklch(0.88 0.02 80)" }}
                >
                  {selectedService.description}
                </p>
                {"sections" in selectedService &&
                (
                  selectedService as {
                    sections?: {
                      title: string;
                      body?: string;
                      items: string[];
                    }[];
                  }
                ).sections ? (
                  <div className="space-y-4 mb-5 max-h-64 overflow-y-auto pr-1">
                    {(
                      (
                        selectedService as {
                          sections?: {
                            title: string;
                            body?: string;
                            items: string[];
                          }[];
                        }
                      ).sections ?? []
                    ).map((sec) => (
                      <div key={sec.title}>
                        <p
                          className="text-xs font-bold mb-1 underline-gold"
                          style={{ color: "oklch(0.85 0.12 68)" }}
                        >
                          {sec.title}
                        </p>
                        {sec.body && (
                          <p
                            className="text-sm leading-relaxed mb-2"
                            style={{ color: "oklch(0.88 0.02 80)" }}
                          >
                            {sec.body}
                          </p>
                        )}
                        {sec.items.length > 0 && (
                          <ul className="space-y-1">
                            {sec.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm"
                                style={{ color: "oklch(0.84 0.02 80)" }}
                              >
                                <span className="mt-0.5 flex-shrink-0 gold-text">
                                  ✦
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-2 mb-5">
                    {selectedService.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: "oklch(0.84 0.02 80)" }}
                      >
                        <span className="mt-0.5 flex-shrink-0 gold-text">
                          ✦
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center gap-2 flex-wrap mb-5">
                  <Badge
                    className="text-xs px-3 py-1 rounded-full flex items-center gap-1"
                    style={{
                      background: "oklch(0.18 0.06 295)",
                      color: "oklch(0.85 0.12 68)",
                    }}
                  >
                    <Clock className="h-3 w-3" />
                    {selectedService.duration}
                  </Badge>
                  <Badge
                    className="text-xs px-3 py-1 rounded-full flex items-center gap-1"
                    style={{
                      background: "oklch(0.16 0.06 145)",
                      color: "oklch(0.82 0.12 145)",
                    }}
                  >
                    <Globe className="h-3 w-3" />
                    {selectedService.mode}
                  </Badge>
                  {"price" in selectedService &&
                    (selectedService as { price?: string }).price && (
                      <Badge
                        className="text-xs px-3 py-1 rounded-full flex items-center gap-1 font-bold"
                        style={{
                          background: "oklch(0.20 0.08 68)",
                          color: "oklch(0.90 0.18 68)",
                          border: "1px solid oklch(0.75 0.18 68)",
                        }}
                      >
                        💰 {(selectedService as { price?: string }).price}
                      </Badge>
                    )}
                </div>
                <Button
                  className="btn-sage w-full"
                  onClick={() => {
                    openWhatsApp(
                      `Hi! I'd like to book a ${selectedService.name} session.`,
                    );
                    setSelectedService(null);
                  }}
                  data-ocid="services.submit_button"
                >
                  Book this Service
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════
          CRYSTAL SHOP — 2-col wider cards
      ══════════════════════════════════════════════════ */}
      <section
        id="shop"
        className="py-24 px-4"
        style={{ background: "#0d0b2b" }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading subtitle={t("shop_subtitle")}>
                {t("shop_heading")}
              </SectionHeading>
              <motion.div
                variants={fadeUp}
                className="max-w-3xl mx-auto text-center mb-12"
              >
                <p
                  className="text-base leading-relaxed mb-3"
                  style={{ color: "oklch(0.88 0.02 80)" }}
                >
                  Crystals are natural energy tools formed within the earth over
                  thousands of years. Each crystal carries a unique vibration
                  that can support emotional balance, spiritual growth, and
                  positive energy.
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "oklch(0.84 0.02 80)" }}
                >
                  At Universal Energy, we offer carefully selected healing
                  crystals that are cleansed and energized with positive
                  intentions.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  {[
                    "❄️ Healing crystals",
                    "❄️ Crystal bracelets",
                    "❄️ Crystal energy items",
                    "❄️ Spiritual crystal tools",
                  ].map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1 rounded-full"
                      style={{
                        background: "oklch(0.16 0.06 295)",
                        color: "oklch(0.85 0.12 68)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* 2-column grid, wider cards */}
            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8"
            >
              {displayProducts.map((product, i) => {
                const badges = [
                  "⭐ Bestseller",
                  "💎 Popular",
                  "✨ New",
                  "🌟 Loved",
                ];
                const badgeColors = [
                  "oklch(0.72 0.15 75)",
                  "oklch(0.55 0.18 290)",
                  "oklch(0.65 0.17 160)",
                  "oklch(0.60 0.16 30)",
                ];
                return (
                  <motion.div
                    key={product.name}
                    variants={fadeUp}
                    className="h-full"
                  >
                    <TiltCard
                      className="product-card h-full flex flex-col group"
                      data-ocid={`shop.item.${i + 1}`}
                      style={{
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "1.5px solid oklch(0.85 0.06 75)",
                        outline: "1px solid rgba(255,255,255,0.4)",
                        outlineOffset: "2px",
                        boxShadow: "0 4px 24px oklch(0.72 0.12 75 / 0.12)",
                      }}
                    >
                      {/* Larger image */}
                      <div
                        className="relative overflow-hidden"
                        style={{ height: "400px", flexShrink: 0 }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          style={{ transformOrigin: "center center" }}
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to top, oklch(0.15 0.04 55 / 0.6) 0%, transparent 50%)",
                          }}
                        />
                        <div
                          className="absolute top-3 left-3 px-2.5 py-1 text-white text-xs font-semibold rounded-full"
                          style={{
                            background: badgeColors[i % badgeColors.length],
                            boxShadow: "0 2px 8px oklch(0 0 0 / 0.25)",
                          }}
                        >
                          {badges[i % badges.length]}
                        </div>
                        <div
                          className="absolute bottom-3 right-3 px-2 py-0.5 text-white text-xs rounded-full"
                          style={{
                            background: "oklch(0.72 0.12 75 / 0.85)",
                            backdropFilter: "blur(6px)",
                          }}
                        >
                          ✦ Healing Crystal
                        </div>
                      </div>

                      {/* Text area with more room */}
                      <div className="p-6 flex flex-col flex-1">
                        <h3
                          className="font-display text-xl font-bold mb-3 leading-tight"
                          style={{ color: "oklch(0.92 0.04 80)" }}
                        >
                          {product.name}
                        </h3>
                        <p
                          className="text-sm leading-relaxed flex-1 mb-5"
                          style={{ color: "oklch(0.85 0.02 80)" }}
                        >
                          {product.description}
                        </p>
                        <Button
                          size="default"
                          className="btn-gold w-full text-sm font-semibold py-3"
                          onClick={() =>
                            openWhatsApp(
                              `Hi! I'm interested in buying the ${product.name}. Please share details.`,
                            )
                          }
                          data-ocid={`shop.item.${i + 1}`}
                        >
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          {t("shop_enquire")}
                        </Button>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="text-center mt-12">
              <Button
                size="lg"
                className="btn-outline-gold px-10"
                onClick={() =>
                  openWhatsApp(
                    "Hi! I'd like to explore your full Crystal Shop collection.",
                  )
                }
                data-ocid="shop.secondary_button"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                {t("shop_visit")}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED PRODUCT ── */}
      <section
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.025 80) 0%, oklch(0.94 0.035 295) 100%)",
        }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp}>
              <div
                className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ aspectRatio: "1" }}
              >
                <img
                  src="/assets/generated/crystal-bracelet-hero.dim_800x800.jpg"
                  alt="All-in-One Crystal Bracelet"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "oklch(0.62 0.12 75)",
                    color: "oklch(0.13 0.05 295)",
                  }}
                >
                  ✦ Featured Product
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-sm uppercase tracking-[0.3em] mb-3 gold-text font-medium">
                {t("featured_label")}
              </p>
              <h2
                className="section-title text-3xl md:text-4xl mb-4"
                style={{ color: "#2d1a6e" }}
              >
                All-in-One Crystal Bracelet
              </h2>
              <p
                className="leading-relaxed mb-4"
                style={{ color: "#2d1a6e", fontWeight: 700 }}
              >
                Our most beloved bracelet combines the healing power of multiple
                crystals — amethyst, rose quartz, black tourmaline, citrine, and
                more — to bring you comprehensive protection, love, and
                abundance.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Balances all 7 chakras simultaneously",
                  "Provides energetic protection & aura cleansing",
                  "Attracts love, clarity, prosperity & peace",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#2d1a6e" }}
                  >
                    <Star className="h-4 w-4 gold-text flex-shrink-0 fill-current" />
                    {feat}
                  </li>
                ))}
              </ul>
              <Button
                size="lg"
                className="btn-gold px-10"
                onClick={() =>
                  openWhatsApp(
                    "Hi! I'm interested in buying the All-in-One Crystal Bracelet. Please share more details.",
                  )
                }
                data-ocid="featured.primary_button"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Buy Now via WhatsApp
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SWAMI SAMARTH — Full-width cinematic banner
      ══════════════════════════════════════════════════ */}
      <section
        id="inspiration"
        className="relative py-28 px-4 overflow-hidden"
        style={{
          background: "oklch(0.08 0.05 295)",
          minHeight: "480px",
        }}
      >
        {/* Dark overlay texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-cosmic.dim_1920x1080.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.18,
          }}
        />
        {/* Gold particle shimmer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.62 0.12 75 / 0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            {/* Portrait — left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-shrink-0 flex flex-col items-center"
            >
              <div
                className="rounded-full overflow-hidden"
                style={{
                  width: "220px",
                  height: "220px",
                  border: "3px solid oklch(0.62 0.12 75)",
                  boxShadow:
                    "0 0 40px oklch(0.62 0.12 75 / 0.5), 0 0 80px oklch(0.62 0.12 75 / 0.25)",
                }}
              >
                <img
                  src="/assets/uploads/gggg-019d2972-e423-768e-8c82-da997e601409-1.jpg"
                  alt="Swami Samarth"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </div>
              <p
                className="mt-4 text-sm tracking-widest uppercase font-bold"
                style={{ color: "oklch(0.85 0.10 68)" }}
              >
                Swami Samarth
              </p>
            </motion.div>

            {/* Quote — right */}
            <motion.div
              className="text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p
                variants={fadeUp}
                className="text-base leading-relaxed mb-4"
                style={{ color: "oklch(0.94 0.02 80)" }}
              >
                At Universal Energy, our work is guided by faith, compassion,
                and divine grace. We believe that spiritual healing becomes more
                powerful when it is done with pure intention and surrender to
                the divine.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-base leading-relaxed mb-8"
                style={{ color: "oklch(0.90 0.02 80)" }}
              >
                His message reminds us that divine guidance is always available
                to those who seek it with a sincere heart.
              </motion.p>

              <motion.blockquote variants={fadeUp} className="relative mb-6">
                <span
                  className="absolute -top-4 -left-2 font-display text-8xl leading-none opacity-20"
                  style={{ color: "oklch(0.62 0.12 75)" }}
                >
                  &ldquo;
                </span>
                <p
                  className="font-display text-3xl md:text-4xl font-light italic leading-relaxed pl-6"
                  style={{ color: "oklch(0.95 0.025 80)" }}
                >
                  {t("inspiration_quote")}
                </p>
                <span
                  className="absolute -bottom-8 -right-2 font-display text-8xl leading-none opacity-20"
                  style={{ color: "oklch(0.62 0.12 75)" }}
                >
                  &rdquo;
                </span>
              </motion.blockquote>

              <motion.p
                variants={fadeUp}
                className="text-sm tracking-widest uppercase mb-8"
                style={{ color: "oklch(0.85 0.10 68)" }}
              >
                {t("inspiration_author")}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.88 0.02 80)" }}
              >
                Through prayer, gratitude, and spiritual awareness, we invite
                positive energy, healing, and inner transformation into our
                lives. This platform is dedicated to spreading positivity,
                guidance, and healing energy to souls across the world.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          TESTIMONIALS — Asymmetric masonry
      ══════════════════════════════════════════════════ */}
      <section
        id="testimonials"
        className="py-24 px-4"
        style={{ background: "#120a30" }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading subtitle={t("testimonials_subtitle")}>
                {t("testimonials_heading")}
              </SectionHeading>
            </motion.div>

            {/* Asymmetric masonry: 1 large left + 2 stacked right */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-6">
              {/* Large card — left */}
              {displayTestimonials[0] && (
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                  className="testimonial-card p-10 flex flex-col justify-between"
                  style={{ minHeight: "340px" }}
                  data-ocid="testimonials.item.1"
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="h-5 w-5 fill-current gold-text"
                        />
                      ))}
                    </div>
                    <p
                      className="font-display text-xl italic leading-relaxed mb-8"
                      style={{ color: "oklch(0.88 0.02 80)" }}
                    >
                      &ldquo;{displayTestimonials[0].quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold"
                      style={{
                        background: "oklch(0.16 0.06 295)",
                        color: "oklch(0.85 0.12 68)",
                      }}
                    >
                      {displayTestimonials[0].name.charAt(0)}
                    </div>
                    <div>
                      <p
                        className="font-semibold"
                        style={{ color: "oklch(0.95 0.02 80)" }}
                      >
                        {displayTestimonials[0].name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.78 0.02 80)" }}
                      >
                        {displayTestimonials[0].role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Two stacked smaller cards — right */}
              <div className="flex flex-col gap-6">
                {displayTestimonials.slice(1, 3).map((t, i) => (
                  <motion.div
                    key={t.quote.slice(0, 20)}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 22,
                      delay: (i + 1) * 0.15,
                    }}
                    className="testimonial-card p-6 flex-1"
                    data-ocid={`testimonials.item.${i + 2}`}
                  >
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="h-4 w-4 fill-current gold-text"
                        />
                      ))}
                    </div>
                    <p
                      className="text-sm leading-relaxed mb-4 italic"
                      style={{ color: "oklch(0.88 0.02 80)" }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{
                          background: "oklch(0.16 0.06 295)",
                          color: "oklch(0.85 0.12 68)",
                        }}
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: "oklch(0.95 0.02 80)" }}
                        >
                          {t.name}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "oklch(0.78 0.02 80)" }}
                        >
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          BOOKING — Steps left + CTA card right
      ══════════════════════════════════════════════════ */}
      <section
        id="booking"
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.025 80) 0%, oklch(0.94 0.04 295) 100%)",
        }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading
                subtitle={t("booking_subtitle")}
                subtitleColor="#2d1a6e"
                titleColor="#2d1a6e"
              >
                {t("booking_heading")}
              </SectionHeading>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* LEFT — Numbered steps */}
              <motion.div variants={fadeUp}>
                <p className="text-3xl mb-6">🌸</p>
                <p
                  className="text-base md:text-lg mb-8 leading-relaxed"
                  style={{ color: "#2d1a6e" }}
                >
                  {t("booking_desc")}
                </p>
                <ol className="space-y-5">
                  {[
                    t("booking_step1"),
                    t("booking_step2"),
                    t("booking_step3"),
                    t("booking_step4"),
                    t("booking_step5"),
                  ].map((step, idx) => (
                    <motion.li
                      key={step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <motion.span
                        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden"
                        style={{
                          background: "oklch(0.62 0.12 75)",
                          color: "white",
                        }}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 18,
                          delay: idx * 0.12,
                        }}
                      >
                        {idx + 1}
                      </motion.span>
                      <div className="pt-1.5">
                        <p
                          className="font-semibold text-sm"
                          style={{ color: "#2d1a6e" }}
                        >
                          {step}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
                <p className="text-sm mt-8 italic" style={{ color: "#1a6e3a" }}>
                  🌍 Sessions available worldwide via online platform.
                </p>
              </motion.div>

              {/* RIGHT — Prominent CTA card */}
              <motion.div variants={fadeUp}>
                <div
                  className="rounded-3xl p-10 text-center"
                  style={{
                    background: "oklch(0.13 0.05 295)",
                    boxShadow: "0 8px 48px oklch(0.55 0.08 75 / 0.18)",
                    border: "1.5px solid oklch(0.85 0.06 75 / 0.5)",
                    outline: "1px solid rgba(255,255,255,0.4)",
                    outlineOffset: "2px",
                  }}
                >
                  <h3
                    className="font-display text-2xl font-semibold mb-3"
                    style={{ color: "#f0e6ff" }}
                  >
                    {t("booking_cta_heading")}
                  </h3>

                  {/* WhatsApp button with sonar rings */}
                  <div className="flex flex-col gap-4 items-center">
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="relative inline-flex justify-center w-full"
                    >
                      <span
                        className="sonar-ring"
                        style={{ animationDelay: "0s" }}
                      />
                      <span
                        className="sonar-ring"
                        style={{ animationDelay: "0.6s" }}
                      />
                      <span
                        className="sonar-ring"
                        style={{ animationDelay: "1.2s" }}
                      />
                      <Button
                        size="lg"
                        className="btn-gold w-full text-base relative z-10"
                        onClick={() =>
                          openWhatsApp(
                            "Hi Pradnya! I'd like to book a healing session. Please share your available slots.",
                          )
                        }
                        data-ocid="booking.primary_button"
                      >
                        <Phone className="mr-2 h-5 w-5" />
                        {t("booking_book_whatsapp")}
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full"
                    >
                      <Button
                        size="lg"
                        className="btn-outline-gold w-full text-base"
                        onClick={() =>
                          window.open(
                            "mailto:universalenergypradnya@gmail.com?subject=Booking%20Enquiry",
                            "_self",
                          )
                        }
                        data-ocid="booking.secondary_button"
                      >
                        <Mail className="mr-2 h-5 w-5" />
                        {t("booking_email")}
                      </Button>
                    </motion.div>
                  </div>

                  <p
                    className="text-xs mt-6"
                    style={{ color: "oklch(0.82 0.08 145)" }}
                  >
                    {t("booking_worldwide")}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CONTACT / FOOTER — 3-col, golden top border
      ══════════════════════════════════════════════════ */}
      <footer
        id="contact"
        className="py-16 px-4"
        style={{
          background: "oklch(0.06 0.04 295)",
          borderTop: "3px solid oklch(0.62 0.12 75 / 0.7)",
          boxShadow: "0 -4px 24px oklch(0.62 0.12 75 / 0.12)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Golden particle rise */}
        {[...Array(18)].map((_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: static decorative list
            key={i}
            className="footer-particle"
            style={
              {
                left: `${(i * 23 + 5) % 100}%`,
                "--size": `${2 + (i % 3) * 1.5}px`,
                "--dur": `${3 + (i % 4) * 1.2}s`,
                "--delay": `${(i * 0.35) % 4}s`,
              } as React.CSSProperties
            }
          />
        ))}
        <div
          className="container mx-auto max-w-5xl"
          style={{ position: "relative", zIndex: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
            {/* Column 1 (larger) — Brand */}
            <div>
              <img
                src="/assets/uploads/logo-019d1f3b-eb47-737e-b8ca-db4f4ede5826.jpg"
                alt="Universal Energy Logo"
                style={{
                  height: "56px",
                  width: "auto",
                  marginBottom: "1.2rem",
                }}
                className="object-contain rounded-md"
              />
              <p
                className="text-base font-display font-semibold mb-2"
                style={{ color: "oklch(0.90 0.02 80)" }}
              >
                Universal Energy
              </p>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{
                  color: "oklch(0.88 0.02 80)",
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "1.05rem",
                }}
              >
                {t("footer_tagline")}
              </p>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.82 0.02 80)" }}
              >
                {t("footer_desc")}
              </p>
              <Badge
                className="text-xs px-3 py-1 rounded-full inline-flex items-center gap-1"
                style={{
                  background: "oklch(0.52 0.1 145 / 0.15)",
                  color: "oklch(0.75 0.04 80)",
                }}
              >
                <Globe className="h-3 w-3" />
                {t("footer_worldwide")}
              </Badge>
            </div>

            {/* Column 2 — Phone */}
            <div>
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                style={{ background: "oklch(0.78 0.15 75 / 0.12)" }}
              >
                <Phone className="h-5 w-5 gold-text" />
              </div>
              <h3
                className="font-semibold mb-2"
                style={{ color: "oklch(0.90 0.02 80)" }}
              >
                {t("footer_call")}
              </h3>
              <a
                href="https://wa.me/918779191599"
                target="_blank"
                rel="noreferrer"
                className="text-lg font-semibold gold-text block mb-1 hover:underline"
                data-ocid="contact.link"
              >
                +91 87791 91599
              </a>
              <p className="text-xs" style={{ color: "oklch(0.82 0.02 80)" }}>
                {t("footer_available")}
              </p>
            </div>

            {/* Column 3 — Email */}
            <div>
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                style={{ background: "oklch(0.52 0.10 145 / 0.12)" }}
              >
                <Mail className="h-5 w-5 sage-text" />
              </div>
              <h3
                className="font-semibold mb-2"
                style={{ color: "oklch(0.90 0.02 80)" }}
              >
                {t("footer_email")}
              </h3>
              <a
                href="mailto:universalenergypradnya@gmail.com"
                className="text-sm font-medium block mb-1 hover:underline"
                style={{ color: "oklch(0.72 0.07 145)" }}
                data-ocid="contact.link"
              >
                universalenergypradnya@gmail.com
              </a>
              <p className="text-xs" style={{ color: "oklch(0.82 0.02 80)" }}>
                {t("footer_respond")}
              </p>
            </div>

            {/* Column 4 — Location */}
            <div>
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                style={{ background: "oklch(0.78 0.15 75 / 0.12)" }}
              >
                <Globe className="h-5 w-5 gold-text" />
              </div>
              <h3
                className="font-semibold mb-2"
                style={{ color: "oklch(0.90 0.02 80)" }}
              >
                {t("footer_location")}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.82 0.02 80)" }}
              >
                {t("footer_address")}
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="border-t pt-8"
            style={{ borderColor: "oklch(0.35 0.03 55)" }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs" style={{ color: "oklch(0.80 0.02 80)" }}>
                © {new Date().getFullYear()} Universal Energy — Pradnya N.
                Chavan. All rights reserved.
              </p>
              <p className="text-xs" style={{ color: "oklch(0.72 0.02 80)" }}>
                Built with ❤️ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                  style={{ color: "oklch(0.62 0.12 75)" }}
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918779191599?text=Hello%2C%20I%20am%20interested%20in%20your%20healing%20services."
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 9999,
          width: "62px",
          height: "62px",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 24px rgba(37,211,102,0.55)",
          transition: "transform 0.2s",
        }}
        title={t("whatsapp_title")}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 32 32"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="WhatsApp"
        >
          <title>WhatsApp</title>
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.478.677 4.8 1.854 6.79L2 30l7.41-1.822A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.45 11.45 0 01-5.84-1.598l-.42-.25-4.4 1.082 1.11-4.28-.274-.44A11.46 11.46 0 014.5 16C4.5 9.648 9.648 4.5 16 4.5S27.5 9.648 27.5 16 22.352 27.5 16 27.5zm6.29-8.57c-.345-.172-2.04-1.006-2.355-1.12-.316-.115-.546-.172-.776.172-.23.345-.89 1.12-1.09 1.35-.2.23-.4.258-.746.086-.345-.172-1.458-.537-2.777-1.713-1.026-.916-1.718-2.047-1.92-2.393-.2-.345-.022-.532.152-.703.156-.154.345-.4.517-.6.172-.2.23-.345.345-.575.115-.23.057-.43-.029-.602-.086-.172-.776-1.87-1.063-2.561-.28-.672-.563-.58-.776-.59l-.66-.01c-.23 0-.603.086-.92.43-.315.345-1.205 1.178-1.205 2.87s1.234 3.328 1.406 3.558c.172.23 2.43 3.71 5.888 5.202.822.355 1.463.567 1.963.725.824.263 1.574.226 2.167.137.66-.099 2.04-.834 2.327-1.64.287-.804.287-1.493.2-1.637-.086-.143-.316-.23-.66-.402z" />
        </svg>
      </a>
    </div>
  );
}
