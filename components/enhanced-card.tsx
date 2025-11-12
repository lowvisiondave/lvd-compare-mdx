import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EnhancedCardProps {
  title: string;
  badge?: string;
  children: React.ReactNode;
}

/**
 * Enhanced Card component with badges
 */
export function EnhancedCard({ title, badge, children }: EnhancedCardProps) {
  return (
    <Card className="my-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          {badge && (
            <Badge variant="secondary" className="ml-2">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
