import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface UserProgress {
  id: string;
  user_id: string;
  topic_id: string;
  completed_at: string;
  created_at: string;
}

export const useProgress = () => {
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) {
        fetchProgress(user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setTimeout(() => {
          fetchProgress(session.user.id);
        }, 0);
      } else {
        setCompletedTopics(new Set());
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProgress = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_progress")
        .select("topic_id")
        .eq("user_id", userId);

      if (error) throw error;

      const completedSet = new Set(data?.map((p) => p.topic_id) || []);
      setCompletedTopics(completedSet);
    } catch (error) {
      console.error("Error fetching progress:", error);
    } finally {
      setLoading(false);
    }
  };

  const markComplete = async (topicId: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to track your progress",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from("user_progress")
        .upsert({
          user_id: user.id,
          topic_id: topicId,
          completed_at: new Date().toISOString(),
        }, {
          onConflict: "user_id,topic_id"
        });

      if (error) throw error;

      setCompletedTopics(prev => new Set([...prev, topicId]));
      toast({
        title: "Progress Saved",
        description: "Topic marked as completed!",
      });
    } catch (error) {
      console.error("Error marking complete:", error);
      toast({
        title: "Error",
        description: "Failed to save progress",
        variant: "destructive",
      });
    }
  };

  const markIncomplete = async (topicId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from("user_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("topic_id", topicId);

      if (error) throw error;

      setCompletedTopics(prev => {
        const newSet = new Set(prev);
        newSet.delete(topicId);
        return newSet;
      });
      toast({
        title: "Progress Updated",
        description: "Topic marked as incomplete",
      });
    } catch (error) {
      console.error("Error marking incomplete:", error);
      toast({
        title: "Error",
        description: "Failed to update progress",
        variant: "destructive",
      });
    }
  };

  const isCompleted = (topicId: string) => completedTopics.has(topicId);

  const getProgressForCategory = (categoryId: string, topicsInCategory: any[]) => {
    const completed = topicsInCategory.filter(t => completedTopics.has(t.id)).length;
    const total = topicsInCategory.length;
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
  };

  const getTotalProgress = (allTopics: any[]) => {
    const completed = allTopics.filter(t => completedTopics.has(t.id)).length;
    const total = allTopics.length;
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
  };

  return {
    completedTopics,
    loading,
    user,
    markComplete,
    markIncomplete,
    isCompleted,
    getProgressForCategory,
    getTotalProgress,
  };
};
