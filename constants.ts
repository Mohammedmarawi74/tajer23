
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
    id: "radar-dark",
    name: "رادار المستثمر (افتراضي)",
    primary: "#10b981", // Emerald 500
    secondary: "#059669",
    background: "#0a0c10",
    cardBg: "rgba(23, 27, 34, 0.8)",
    textColor: "#ffffff",
    glowColor: "rgba(16, 185, 129, 0.2)"
  },
  {
    id: "ocean-deep",
    name: "محيط عميق",
    primary: "#3b82f6", // Blue 500
    secondary: "#2563eb",
    background: "#0f172a",
    cardBg: "rgba(30, 41, 59, 0.8)",
    textColor: "#f8fafc",
    glowColor: "rgba(59, 130, 246, 0.2)"
  },
  {
    id: "royal-purple",
    name: "ملكي أرجواني",
    primary: "#a855f7", // Purple 500
    secondary: "#9333ea",
    background: "#1e1b4b",
    cardBg: "rgba(49, 46, 129, 0.8)",
    textColor: "#ffffff",
    glowColor: "rgba(168, 85, 247, 0.2)"
  }
];
