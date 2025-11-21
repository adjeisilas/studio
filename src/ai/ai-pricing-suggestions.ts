// This is an AI-powered pricing suggestion flow for farmers.
//
// - getPricingSuggestions - A function that gets the pricing suggestions.
// - PricingSuggestionsInput - The input type for the getPricingSuggestions function.
// - PricingSuggestionsOutput - The return type for the getPricingSuggestions function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PricingSuggestionsInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productCategory: z.string().describe('The category of the product.'),
  currentPrice: z.number().describe('The current price of the product.'),
  quantityAvailable: z.number().describe('The quantity of the product available.'),
  location: z.string().describe('The location where the product is being sold.'),
});

export type PricingSuggestionsInput = z.infer<typeof PricingSuggestionsInputSchema>;

const PricingSuggestionsOutputSchema = z.object({
  suggestedPrice: z.number().describe('The AI-suggested price for the product.'),
  reasoning: z.string().describe('The reasoning behind the suggested price.'),
});

export type PricingSuggestionsOutput = z.infer<typeof PricingSuggestionsOutputSchema>;

export async function getPricingSuggestions(input: PricingSuggestionsInput): Promise<PricingSuggestionsOutput> {
  return pricingSuggestionsFlow(input);
}

const pricingSuggestionsPrompt = ai.definePrompt({
  name: 'pricingSuggestionsPrompt',
  input: {schema: PricingSuggestionsInputSchema},
  output: {schema: PricingSuggestionsOutputSchema},
  prompt: `You are an AI pricing assistant for farmers.

You will analyze the following product information and suggest an optimal price based on demand, market trends, and competitor pricing in the area.

Product Name: {{{productName}}}
Product Category: {{{productCategory}}}
Current Price: {{{currentPrice}}}
Quantity Available: {{{quantityAvailable}}}
Location: {{{location}}}

Consider these factors when suggesting a price:
- Current demand for the product in the specified location
- Market trends for similar products
- Competitor pricing in the area

Provide a suggested price and a brief explanation of your reasoning.

Suggested Price:`,
});

const pricingSuggestionsFlow = ai.defineFlow(
  {
    name: 'pricingSuggestionsFlow',
    inputSchema: PricingSuggestionsInputSchema,
    outputSchema: PricingSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await pricingSuggestionsPrompt(input);
    return output!;
  }
);
