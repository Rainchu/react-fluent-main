import { useState, useMemo, useCallback } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { topics, categories } from "@/lib/topics";
import { Link, useNavigate } from "react-router-dom";

export const TopicSearch = () => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const navigate = useNavigate();

  const filteredTopics = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(searchTerm) ||
        topic.description.toLowerCase().includes(searchTerm) ||
        topic.category.toLowerCase().includes(searchTerm)
    ).slice(0, 8); // Limit results
  }, [query]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!filteredTopics.length) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredTopics.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredTopics.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (selectedIndex >= 0 && filteredTopics[selectedIndex]) {
            navigate(filteredTopics[selectedIndex].route);
            setQuery("");
            setSelectedIndex(-1);
          }
          break;
        case "Escape":
          setQuery("");
          setSelectedIndex(-1);
          break;
      }
    },
    [filteredTopics, selectedIndex, navigate]
  );

  // Reset selection when query changes
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSelectedIndex(-1);
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.title || categoryId;
  };

  const levelStyles = {
    basic: "bg-green-500/10 text-green-500 border-green-500/20",
    intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  };

  const showResults = isFocused && query.trim().length > 0;

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search topics... (e.g., 'closures', 'react hooks', 'authentication')"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={handleKeyDown}
          className="pl-12 pr-10 h-14 text-lg bg-card border-border rounded-xl shadow-sm focus-visible:ring-primary"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setSelectedIndex(-1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-colors"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50">
          {filteredTopics.length > 0 ? (
            <ul className="divide-y divide-border" role="listbox">
              {filteredTopics.map((topic, index) => (
                <li key={topic.id} role="option" aria-selected={index === selectedIndex}>
                  <Link
                    to={topic.route}
                    className={`flex items-center justify-between p-4 transition-colors ${
                      index === selectedIndex
                        ? "bg-primary/10 border-l-2 border-primary"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => { setQuery(""); setSelectedIndex(-1); }}
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{topic.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {getCategoryName(topic.category)}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={levelStyles[topic.level]}
                    >
                      {topic.level}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-6 text-center text-muted-foreground">
              No topics found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};
