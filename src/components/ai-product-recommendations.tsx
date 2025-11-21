"use client";

import { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { getAIProductRecommendations } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Loader, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "./ui/badge";

type Recommendation = {
  name: string;
  description: string;
};

export default function AiProductRecommendations() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetRecommendations = () => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await getAIProductRecommendations({
          customerBrowsingHistory: "User has viewed organic tomatoes, fresh lettuce, and searched for 'local honey'.",
          customerPreferences: "User prefers organic products and has a budget of under $50.",
        });
        if (result.length === 0) {
            toast({
                title: "No Recommendations Found",
                description: "The AI couldn't find specific recommendations for this query.",
                variant: "destructive"
            });
        }
        setRecommendations(result);
      } catch (e: any) {
        setError(e.message);
        toast({
            title: "Error",
            description: e.message,
            variant: "destructive"
        })
      }
    });
  };

  return (
    <div className="w-full">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Need some inspiration?</CardTitle>
          <CardDescription>
            Click the button below and our AI will suggest some products based on your recent activity and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button onClick={handleGetRecommendations} disabled={isPending} size="lg">
            {isPending ? (
              <Loader className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate AI Recommendations
          </Button>

          {error && (
            <Alert variant="destructive" className="mt-4 text-left">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {recommendations.length > 0 && (
             <div className="mt-6 grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 text-left">
                {recommendations.map((rec, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-lg">{rec.name}</CardTitle>
                            <Badge variant="outline" className="w-fit">AI Suggestion</Badge>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{rec.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
