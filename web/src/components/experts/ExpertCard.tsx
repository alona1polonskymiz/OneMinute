import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, CategoryId, CURRENCY_SYMBOL } from "@/lib/constants";

interface ExpertCardProps {
  id: string;
  name: string;
  avatarUrl?: string | null;
  bio: string;
  categories: CategoryId[];
  pricePerMinute: number;
  rating: number;
  totalSessions: number;
  isAvailable: boolean;
}

export function ExpertCard({
  id,
  name,
  avatarUrl,
  bio,
  categories,
  pricePerMinute,
  rating,
  totalSessions,
  isAvailable,
}: ExpertCardProps) {
  return (
    <Card hoverable className="flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <Avatar src={avatarUrl} name={name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg truncate">{name}</h3>
            {isAvailable && <Badge variant="success">זמין</Badge>}
          </div>
          <p className="text-sm text-muted line-clamp-2">{bio}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Badge key={cat} variant="info">
            {CATEGORIES[cat]?.icon} {CATEGORIES[cat]?.label}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-4 text-sm">
          <span className="text-muted">
            {rating.toFixed(1)} ({totalSessions} שיחות)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-bold text-primary text-lg">
            {CURRENCY_SYMBOL}{pricePerMinute}/דקה
          </span>
          <Link href={`/experts/${id}`}>
            <Button size="sm">צפה בפרופיל</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
