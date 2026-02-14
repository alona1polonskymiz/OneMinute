export const CATEGORIES = {
  PROGRAMMING: {
    id: "PROGRAMMING",
    label: "תכנות",
    icon: "💻",
    description: "מפתחים ומתכנתים בכל השפות והטכנולוגיות",
  },
  VIBE_CODING: {
    id: "VIBE_CODING",
    label: "וייב קודינג",
    icon: "🎨",
    description: "בניית אתרים ואפליקציות בגישה יצירתית",
  },
  STOCK_MARKET: {
    id: "STOCK_MARKET",
    label: "שוק ההון",
    icon: "📈",
    description: "ניתוח מניות, אופציות ושוקי הון",
  },
  FINANCIAL_ADVISORY: {
    id: "FINANCIAL_ADVISORY",
    label: "ייעוץ פיננסי",
    icon: "💰",
    description: "תכנון פיננסי, חיסכון והשקעות",
  },
  BUSINESS: {
    id: "BUSINESS",
    label: "עסקים",
    icon: "🏢",
    description: "ייעוץ עסקי, אסטרטגיה וניהול",
  },
  MARKETING: {
    id: "MARKETING",
    label: "שיווק",
    icon: "📣",
    description: "שיווק דיגיטלי, מיתוג ופרסום",
  },
  DESIGN: {
    id: "DESIGN",
    label: "עיצוב",
    icon: "🎯",
    description: "עיצוב גרפי, UI/UX ומיתוג",
  },
  LEGAL: {
    id: "LEGAL",
    label: "משפטים",
    icon: "⚖️",
    description: "ייעוץ משפטי בתחומים שונים",
  },
  OTHER: {
    id: "OTHER",
    label: "אחר",
    icon: "🔮",
    description: "תחומים נוספים",
  },
} as const;

export type CategoryId = keyof typeof CATEGORIES;

export const CURRENCY_SYMBOL = "₪";

export const MIN_PRICE_PER_MINUTE = 1;
export const MAX_PRICE_PER_MINUTE = 100;
