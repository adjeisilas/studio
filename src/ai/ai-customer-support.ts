'use server';

/**
 * @fileOverview An AI-powered customer support agent.
 *
 * - aiCustomerSupport - A function that handles customer support queries.
 * - AiCustomerSupportInput - The input type for the aiCustomerSupport function.
 * - AiCustomerSupportOutput - The return type for the aiCustomerSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCustomerSupportInputSchema = z.object({
  query: z.string().describe('The customer support query.'),
});
export type AiCustomerSupportInput = z.infer<typeof AiCustomerSupportInputSchema>;

const AiCustomerSupportOutputSchema = z.object({
  response: z.string().describe('The response to the customer support query.'),
});
export type AiCustomerSupportOutput = z.infer<typeof AiCustomerSupportOutputSchema>;

export async function aiCustomerSupport(input: AiCustomerSupportInput): Promise<AiCustomerSupportOutput> {
  return aiCustomerSupportFlow(input);
}

const aiCustomerSupportPrompt = ai.definePrompt({
  name: 'aiCustomerSupportPrompt',
  input: {schema: AiCustomerSupportInputSchema},
  output: {schema: AiCustomerSupportOutputSchema},
  prompt: `You are an AI-powered customer support agent for AgriConnect, a platform connecting farmers directly to customers.\nYour goal is to provide quick and helpful answers to user queries related to product availability, pricing, delivery options, and general platform information.\n\nUser Query: {{{query}}}\n\nResponse:`,
});

const aiCustomerSupportFlow = ai.defineFlow(
  {
    name: 'aiCustomerSupportFlow',
    inputSchema: AiCustomerSupportInputSchema,
    outputSchema: AiCustomerSupportOutputSchema,
  },
  async input => {
    const {output} = await aiCustomerSupportPrompt(input);
    return output!;
  }
);
