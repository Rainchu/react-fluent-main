import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { TopicCard } from "@/components/TopicCard";
import { categories, topics } from "@/lib/topics";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const category = categories.find(c => c.id === categoryId);
  const categoryTopics = topics.filter(t => t.category === categoryId);
  const { isCompleted, getProgressForCategory } = useProgress();
  const progress = getProgressForCategory(categoryId || '', categoryTopics);

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container-custom py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Category not found</h1>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container-custom py-12">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Categories
          </Link>
        </Button>

        <div className="space-y-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{category.title}</h1>
              <p className="text-lg text-muted-foreground">{category.description}</p>
            </div>
          </div>
          
          {progress.total > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">
                  {progress.completed} / {progress.total} topics completed
                </span>
              </div>
              <Progress value={progress.percentage} className="h-2" />
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {categoryTopics.map((topic) => (
            <TopicCard 
              key={topic.id} 
              {...topic} 
              completed={isCompleted(topic.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
