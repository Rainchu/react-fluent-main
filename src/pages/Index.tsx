import { Navbar } from "@/components/Navbar";
import { CategoryCard } from "@/components/CategoryCard";
import { TopicSearch } from "@/components/TopicSearch";
import { categories, topics } from "@/lib/topics";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, BookOpen, Code, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useProgress } from "@/hooks/useProgress";
import AdBanner from "@/components/adsense/AdBanner";

const Index = () => {
  const { getProgressForCategory, getTotalProgress, user } = useProgress();
  const totalProgress = getTotalProgress(topics);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container-custom py-20 md:py-32">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Your Complete{" "}
            <span className="gradient-text">Interview Prep Lab</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            From fundamentals to advanced concepts — practice with interactive code examples and crush your next tech interview
          </p>
          {user && totalProgress.total > 0 && (
            <div className="max-w-md mx-auto space-y-2 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-medium">
                  {totalProgress.completed} / {totalProgress.total} topics
                </span>
              </div>
              <Progress value={totalProgress.percentage} className="h-3" />
            </div>
          )}
          <div className="pt-8">
            <TopicSearch />
          </div>
          <div className="flex flex-wrap gap-4 justify-center pt-6">
            {!user && (
              <Button size="lg" asChild>
                <Link to="/auth" className="flex items-center gap-2">
                  Sign In to Track Progress
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        <section>
          <AdBanner
           slotId="1234567890" 
        format="horizontal" 
        className="h-7"
         />
        </section>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="text-center space-y-3 p-6">
            <div className="inline-flex p-3 rounded-lg bg-primary/10">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">Learn by Doing</h3>
            <p className="text-muted-foreground">
              Interactive examples with live code editing and instant results
            </p>
          </div>
          <div className="text-center space-y-3 p-6">
            <div className="inline-flex p-3 rounded-lg bg-accent/10">
              <Code className="h-8 w-8 text-accent" />
            </div>
            <h3 className="font-semibold text-lg">Real Interview Questions</h3>
            <p className="text-muted-foreground">
              Curated topics from actual technical interviews at top companies
            </p>
          </div>
          <div className="text-center space-y-3 p-6">
            <div className="inline-flex p-3 rounded-lg bg-warning/10">
              <Zap className="h-8 w-8 text-warning" />
            </div>
            <h3 className="font-semibold text-lg">Track Your Progress</h3>
            <p className="text-muted-foreground">
              Save your progress, bookmark favorites, and see what you've mastered
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="container-custom py-16">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Learning Paths</h2>
          <p className="text-lg text-muted-foreground">
            Choose a category to start your journey from basics to advanced concepts
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const categoryTopics = topics.filter(t => t.category === category.id);
            const topicCount = categoryTopics.length;
            const progress = getProgressForCategory(category.id, categoryTopics);
            return (
              <CategoryCard
                key={category.id}
                {...category}
                topicCount={topicCount}
                progress={progress}
              />
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="container-custom py-20">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Learning?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of developers preparing for their dream job. Create an account to save your progress and track your learning journey.
            </p>
            <Button size="lg" asChild>
              <Link to="/auth" className="flex items-center gap-2">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container-custom py-8 text-center text-muted-foreground">
          <p>Built with ❤️ for Interview Prep</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
