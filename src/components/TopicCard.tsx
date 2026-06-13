import { Link } from "react-router-dom";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";
import { TopicLevel } from "@/lib/topics";

interface TopicCardProps {
  id: string;
  title: string;
  description: string;
  level: TopicLevel;
  route: string;
  completed?: boolean;
}

export const TopicCard = ({ title, description, route, completed }: TopicCardProps) => {
  return (
    <Link to={route}>
      <Card className="card-hover cursor-pointer group relative">
        <CardHeader>
          <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center gap-2">
            {title}
            {completed ? (
              <CheckCircle2 className="h-4 w-4 text-success" />
            ) : (
              <Circle className="h-4 w-4 text-muted-foreground" />
            )}
          </CardTitle>
          <CardDescription className="mt-2">{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
};
