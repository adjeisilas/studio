"use server";

import {
  getProductRecommendations,
  type ProductRecommendationsInput,
} from '@/ai/flows/ai-product-recommendations';
import { z } from "zod";

const inputSchema = z.object({
  customerBrowsingHistory: z.string(),
  customerPreferences: z.string(),
});

export async function getAIProductRecommendations(input: ProductRecommendationsInput) {
  const parsedInput = inputSchema.safeParse(input);

  if (!parsedInput.success) {
    throw new Error("Invalid input for AI product recommendations.");
  }

  try {
    const result = await getProductRecommendations(parsedInput.data);
    
    // The AI output is a string. We need to parse it into a more usable format.
    // This is a simple parser, a more robust one would be needed for production.
    const products = result.recommendedProducts
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.startsWith('- ') || line.startsWith('* '))
      .map(line => {
        // Example line: "- **Vintage Leather Jacket**: A classic, stylish jacket perfect for all seasons. [Link to product]"
        const nameMatch = line.match(/\*\*(.*?)\*\*/);
        const descMatch = line.match(/:\s*(.*?)\s*\[/);
        
        return {
          name: nameMatch ? nameMatch[1] : 'Unknown Product',
          description: descMatch ? descMatch[1] : 'No description available.',
        };
      });

    return products;

  } catch (error) {
    console.error("Error getting AI product recommendations:", error);
    throw new Error("Failed to get AI recommendations. Please try again later.");
  }
}
