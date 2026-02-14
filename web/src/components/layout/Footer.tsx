import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-primary mb-3">OneMinute</h3>
            <p className="text-muted text-sm max-w-md">
              הפלטפורמה שמחברת בינך לבין מומחים מובילים. קבל ייעוץ מקצועי בכל
              תחום, שלם רק על הזמן שצרכת.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3">קישורים</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/experts" className="hover:text-primary transition-colors">
                  מצא מומחה
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-primary transition-colors">
                  קטגוריות
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-primary transition-colors">
                  איך זה עובד
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3">תמיכה</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/help" className="hover:text-primary transition-colors">
                  מרכז עזרה
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  תנאי שימוש
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  מדיניות פרטיות
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} OneMinute. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}
