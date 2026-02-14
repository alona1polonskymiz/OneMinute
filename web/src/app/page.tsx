import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CATEGORIES } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              מומחים מובילים
              <br />
              <span className="text-primary">בהישג דקה</span>
            </h1>
            <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto">
              התחבר למומחים בתכנות, שוק ההון, ייעוץ פיננסי ועוד.
              <br />
              שלם רק על הזמן שצרכת — דקה בדקה.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/experts">
                <Button size="lg">מצא מומחה עכשיו</Button>
              </Link>
              <Link href="/auth/register?role=expert">
                <Button variant="outline" size="lg">
                  הצטרף כמומחה
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">איך זה עובד?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">בחר מומחה</h3>
              <p className="text-muted">
                חפש מומחה לפי תחום, דירוג ומחיר. צפה בפרופיל וביקורות.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">התחל שיחה</h3>
              <p className="text-muted">
                צ&apos;אט, שיחת קול או וידאו — בחר את הדרך שנוחה לך.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">שלם לפי דקה</h3>
              <p className="text-muted">
                הטיימר רץ, אתה שולט. עצור בכל רגע או קנה עוד זמן.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">תחומי מומחיות</h2>
          <p className="text-muted text-center mb-12 max-w-xl mx-auto">
            מצא את המומחה המתאים לך מתוך מגוון תחומים
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.values(CATEGORIES).map((category) => (
              <Link
                key={category.id}
                href={`/experts?category=${category.id}`}
              >
                <Card hoverable className="text-center">
                  <div className="text-3xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold mb-1">{category.label}</h3>
                  <p className="text-xs text-muted">{category.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">אתה מומחה? הצטרף אלינו</h2>
          <p className="text-white/80 mb-8 text-lg">
            הגדר את המחיר שלך, קבל לקוחות ותרוויח על הידע שלך — דקה בדקה.
          </p>
          <Link href="/auth/register?role=expert">
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              הירשם כמומחה
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
