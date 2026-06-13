import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import { TopicLevel } from "@/lib/topics";

interface CategoryCardProps {
  id: string;
  title: string;
  description: string;
  level: TopicLevel;
  icon: string;
  topicCount: number;
  progress?: {
    completed: number;
    total: number;
    percentage: number;
  };
}

const levelStyles = {
  basic: "level-badge-basic",
  intermediate: "level-badge-intermediate",
  advanced: "level-badge-advanced",
};

export const CategoryCard = ({ id, title, description, level, icon, topicCount, progress }: CategoryCardProps) => {
  return (
    <Link to={`/category/${id}`}>
      <Card className="card-hover cursor-pointer group">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="text-4xl mb-2">{icon}</div>
            <Badge className={levelStyles[level]} variant="secondary">
              {level}
            </Badge>
          </div>
          <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {progress && progress.total > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">
                    {progress.completed} / {progress.total}
                  </span>
                </div>
                <Progress value={progress.percentage} className="h-2" />
              </div>
            )}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{topicCount} topics</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
