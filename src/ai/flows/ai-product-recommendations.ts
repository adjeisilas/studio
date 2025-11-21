'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered product recommendations to customers.
 *
 * It includes the following:
 * - `getProductRecommendations`: An exported function to trigger the product recommendation flow.
 * - `ProductRecommendationsInput`: The input type for the `getProductRecommendations` function, defining the customer's browsing history and preferences.
 * - `ProductRecommendationsOutput`: The output type for the `getProductRecommendations` function, defining the list of recommended products.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  customerBrowsingHistory: z
    .string()
    .describe(
      'A description of the customer browsing history, including viewed products, categories, and search queries.'
    ),
  customerPreferences: z
    .string()
    .describe(
      'A description of the customer preferences, including preferred brands, price ranges, and product features.'
    ),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .string()
    .describe(
      'A list of recommended products, including product names, descriptions, and links to the product pages.'
    ),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

export async function getProductRecommendations(
  input: ProductRecommendationsInput
): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an AI assistant specializing in product recommendations for e-commerce customers.

  Based on the customer's browsing history and preferences, provide a list of recommended products.

  Browsing History: {{{customerBrowsingHistory}}}
  Preferences: {{{customerPreferences}}}

  Recommended Products:`,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
