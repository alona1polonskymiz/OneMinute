import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CATEGORIES, CategoryId, CURRENCY_SYMBOL } from "@/lib/constants";

// Demo data — will be replaced with real DB queries
const DEMO_EXPERT = {
  id: "1",
  name: "דני כהן",
  avatarUrl: null,
  bio: "מפתח Full-Stack עם 10 שנות ניסיון. מתמחה ב-React, Node.js ו-TypeScript. עבדתי בחברות מובילות בהייטק ויכול לעזור בכל שאלה טכנית.",
  categories: ["PROGRAMMING" as CategoryId],
  pricePerMinute: 5,
  rating: 4.8,
  totalSessions: 234,
  totalMinutes: 4520,
  isAvailable: true,
  reviews: [
    { id: "r1", author: "יעל מ.", rating: 5, comment: "מקצועי ומסביר מעולה! עזר לי לפתור באג מורכב תוך דקות.", createdAt: "2025-12-15" },
    { id: "r2", author: "אבי ד.", rating: 5, comment: "ממליץ בחום. ידע רחב מאוד ב-React.", createdAt: "2025-12-10" },
    { id: "r3", author: "נועה ש.", rating: 4, comment: "עזר לי עם ארכיטקטורת הפרויקט. מאוד סבלני.", createdAt: "2025-11-28" },
  ],
};

export default async function ExpertProfilePage() {
  const expert = DEMO_EXPERT;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Avatar src={expert.avatarUrl} name={expert.name} size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold">{expert.name}</h1>
                {expert.isAvailable ? (
                  <Badge variant="success">זמין עכשיו</Badge>
                ) : (
                  <Badge variant="default">לא זמין</Badge>
                )}
              </div>
              <p className="text-muted mb-4">{expert.bio}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {expert.categories.map((cat) => (
                  <Badge key={cat} variant="info">
                    {CATEGORIES[cat]?.icon} {CATEGORIES[cat]?.label}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-6 text-sm text-muted">
                <span>{expert.rating.toFixed(1)} דירוג</span>
                <span>{expert.totalSessions} שיחות</span>
                <span>{expert.totalMinutes} דקות ייעוץ</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Pricing & Action */}
        <Card className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted mb-1">מחיר לדקה</p>
              <p className="text-3xl font-bold text-primary">
                {CURRENCY_SYMBOL}{expert.pricePerMinute}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Button size="lg" disabled={!expert.isAvailable}>
                {expert.isAvailable ? "התחל שיחה" : "המומחה לא זמין"}
              </Button>
              <p className="text-xs text-muted text-center">
                ניתן לעצור בכל רגע
              </p>
            </div>
          </div>
        </Card>

        {/* Reviews */}
        <div>
          <h2 className="text-xl font-bold mb-4">
            ביקורות ({expert.reviews.length})
          </h2>
          <div className="space-y-4">
            {expert.reviews.map((review) => (
              <Card key={review.id}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar name={review.author} size="sm" />
                    <span className="font-medium">{review.author}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-secondary">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted">{review.comment}</p>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
