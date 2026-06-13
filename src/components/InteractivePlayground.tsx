import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Play, RotateCcw } from "lucide-react";
import { toast } from "sonner";

interface InteractivePlaygroundProps {
  initialCode: string;
  title?: string;
  description?: string;
}

export const InteractivePlayground = ({
  initialCode,
  title = "Try It Yourself",
  description = "Modify the code and see the results",
}: InteractivePlaygroundProps) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string>("");

  const runCode = () => {
    try {
      // Capture console.log output
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      };

      // Execute the code
      // eslint-disable-next-line no-eval
      eval(code);

      console.log = originalLog;
      setOutput(logs.join('\n') || 'Code executed successfully (no output)');
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : String(error)}`);
      toast.error("Code execution failed");
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="font-mono text-sm min-h-[200px]"
            placeholder="Write your code here..."
          />
        </div>
        
        <div className="flex gap-2">
          <Button onClick={runCode} className="flex items-center gap-2">
            <Play className="h-4 w-4" />
            Run Code
          </Button>
          <Button onClick={resetCode} variant="outline" className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        {output && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Output:</h4>
            <pre className="bg-muted text-foreground p-4 rounded-lg overflow-x-auto text-sm">
              {output}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
