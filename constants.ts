
import { Theme, SlideContent } from './types';

export const DEFAULT_CONTENT: SlideContent = {
  title: "الركائز الاستراتيجية للتحول الرقمي",
  subtitle: "تحليل البيانات والنمو الاقتصادي باستخدام الذكاء الاصطناعي",
  features: [
    {
      id: "1",
      title: "تحليل ذكي",
      description: "استخدام خوارزميات متقدمة لتحليل البيانات الضخمة وفهم الاتجاهات السوقية بدقة عالية.",
      icon: "Brain"
    },
    {
      id: "2",
      title: "توصيات تلقائية",
      description: "نظام اقتراح ذكي يقدم أفضل الفرص الاستثمارية بناءً على ملف المخاطر الخاص بك.",
      icon: "Zap"
    },
    {
      id: "3",
      title: "تنبؤات مستقبلية",
      description: "قدرة عالية على استقراء المستقبل المالي من خلال نماذج التعلم العميق المتطورة.",
      icon: "TrendingUp"
    }
  ]
};

export const THEMES: Theme[] = [
  {
    id: "al-tajer-light",
    name: "التاجر الرقمي (فاتح)",
    primary: "#2563EB", // Electric Blue
    secondary: "#1E40AF",
    background: "#FFFFFF",
    cardBg: "#FFFFFF",
    textColor: "#0F172A", // Charcoal Black
    glowColor: "rgba(37, 99, 235, 0.15)"
  },
  {
    id: "al-tajer-gray",
    name: "التاجر الرقمي (رمادي)",
    primary: "#2563EB", // Electric Blue
    secondary: "#1E40AF",
    background: "#F8FAFC", // Light Gray
    cardBg: "#FFFFFF",
    textColor: "#0F172A", // Charcoal Black
    glowColor: "rgba(37, 99, 235, 0.15)"
  },
  {
    id: "al-tajer-dark",
    name: "التاجر الرقمي (داكن)",
    primary: "#2563EB", // Electric Blue
    secondary: "#1E40AF",
    background: "#0F172A",
    cardBg: "#1E293B",
    textColor: "#FFFFFF",
    glowColor: "rgba(37, 99, 235, 0.25)"
  },
  {
    id: "mint-fresh",
    name: "نعناع منعش",
    primary: "#10B981", // Mint Green
    secondary: "#059669",
    background: "#FFFFFF",
    cardBg: "#FFFFFF",
    textColor: "#0F172A",
    glowColor: "rgba(16, 185, 129, 0.15)"
  },
  {
    id: "purple-soft",
    name: "بنفسجي ناعم",
    primary: "#A855F7", // Soft Purple
    secondary: "#9333EA",
    background: "#F8FAFC",
    cardBg: "#FFFFFF",
    textColor: "#0F172A",
    glowColor: "rgba(168, 85, 247, 0.15)"
  },
  {
    id: "orange-alert",
    name: "برتقالي تنبيهي",
    primary: "#F97316", // Orange
    secondary: "#EA580C",
    background: "#FFFFFF",
    cardBg: "#FFFFFF",
    textColor: "#0F172A",
    glowColor: "rgba(249, 115, 22, 0.15)"
  }
];

// Font family for Arabic text
export const ARABIC_FONT_FAMILY = "'Tajawal', 'Cairo', 'Almarai', sans-serif";
