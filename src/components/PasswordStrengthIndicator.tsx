import { useMemo } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface Requirement {
  label: string;
  test: (password: string) => boolean;
}

const requirements: Requirement[] = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "Contains uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "Contains lowercase letter", test: (p) => /[a-z]/.test(p) },
  { label: "Contains number", test: (p) => /[0-9]/.test(p) },
  { label: "Contains special character (!@#$%^&*)", test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
];

const getStrengthLevel = (score: number): { label: string; color: string } => {
  if (score === 0) return { label: "", color: "" };
  if (score <= 2) return { label: "Weak", color: "bg-destructive" };
  if (score <= 3) return { label: "Fair", color: "bg-yellow-500" };
  if (score <= 4) return { label: "Good", color: "bg-blue-500" };
  return { label: "Strong", color: "bg-green-500" };
};

const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  const { score, passed } = useMemo(() => {
    const results = requirements.map((req) => req.test(password));
    return {
      score: results.filter(Boolean).length,
      passed: results,
    };
  }, [password]);

  const strength = getStrengthLevel(score);

  if (!password) return null;

  return (
    <div className="space-y-3 mt-2">
      {/* Strength bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Password strength</span>
          <span className={cn(
            "text-xs font-medium",
            score <= 2 && "text-destructive",
            score === 3 && "text-yellow-500",
            score === 4 && "text-blue-500",
            score === 5 && "text-green-500"
          )}>
            {strength.label}
          </span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all duration-300",
                level <= score ? strength.color : "bg-muted"
              )}
            />
          ))}
        </div>
      </div>

      {/* Requirements list */}
      <ul className="space-y-1">
        {requirements.map((req, index) => (
          <li
            key={req.label}
            className={cn(
              "flex items-center gap-2 text-xs transition-colors duration-200",
              passed[index] ? "text-green-500" : "text-muted-foreground"
            )}
          >
            {passed[index] ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            )}
            {req.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordStrengthIndicator;
