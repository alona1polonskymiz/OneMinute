import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ExpertCard } from "@/components/experts/ExpertCard";
import { CATEGORIES, CategoryId } from "@/lib/constants";

// Demo data — will be replaced with real DB queries
const DEMO_EXPERTS = [
  {
    id: "1",
    name: "דני כהן",
    avatarUrl: null,
    bio: "מפתח Full-Stack עם 10 שנות ניסיון. מתמחה ב-React, Node.js ו-TypeScript.",
    categories: ["PROGRAMMING" as CategoryId],
    pricePerMinute: 5,
    rating: 4.8,
    totalSessions: 234,
    isAvailable: true,
  },
  {
    id: "2",
    name: "מיכל לוי",
    avatarUrl: null,
    bio: "יועצת פיננסית מוסמכת. מלווה לקוחות בתכנון פיננסי, חיסכון והשקעות.",
    categories: ["FINANCIAL_ADVISORY" as CategoryId],
    pricePerMinute: 8,
    rating: 4.9,
    totalSessions: 189,
    isAvailable: true,
  },
  {
    id: "3",
    name: "אורי שפירא",
    avatarUrl: null,
    bio: "סוחר ומנתח שוק ההון. מתמחה במניות, אופציות ו-Forex.",
    categories: ["STOCK_MARKET" as CategoryId],
    pricePerMinute: 10,
    rating: 4.7,
    totalSessions: 312,
    isAvailable: false,
  },
  {
    id: "4",
    name: "שרה גולדברג",
    avatarUrl: null,
    bio: "מומחית וייב קודינג. בונה אתרים ואפליקציות בגישה יצירתית עם AI.",
    categories: ["VIBE_CODING" as CategoryId, "PROGRAMMING" as CategoryId],
    pricePerMinute: 6,
    rating: 4.6,
    totalSessions: 98,
    isAvailable: true,
  },
  {
    id: "5",
    name: "יוסי אברהם",
    avatarUrl: null,
    bio: "יועץ עסקי ומומחה שיווק דיגיטלי. עוזר לעסקים לצמוח.",
    categories: ["BUSINESS" as CategoryId, "MARKETING" as CategoryId],
    pricePerMinute: 7,
    rating: 4.5,
    totalSessions: 156,
    isAvailable: true,
  },
];

interface ExpertsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ExpertsPage({ searchParams }: ExpertsPageProps) {
  const params = await searchParams;
  const selectedCategory = params.category as CategoryId | undefined;

  const filteredExperts = selectedCategory
    ? DEMO_EXPERTS.filter((e) => e.categories.includes(selectedCategory))
    : DEMO_EXPERTS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">מצא מומחה</h1>
          <p className="text-muted">בחר תחום וצפה במומחים הזמינים</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <a
            href="/experts"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !selectedCategory
                ? "bg-primary text-white"
                : "bg-card border border-border hover:bg-card-hover"
            }`}
          >
            הכל
          </a>
          {Object.values(CATEGORIES).map((cat) => (
            <a
              key={cat.id}
              href={`/experts?category=${cat.id}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat.id
                  ? "bg-primary text-white"
                  : "bg-card border border-border hover:bg-card-hover"
              }`}
            >
              {cat.icon} {cat.label}
            </a>
          ))}
        </div>

        {/* Expert List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredExperts.map((expert) => (
            <ExpertCard key={expert.id} {...expert} />
          ))}
        </div>

        {filteredExperts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-2xl mb-2">🔍</p>
            <p className="text-muted text-lg">לא נמצאו מומחים בקטגוריה זו</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
