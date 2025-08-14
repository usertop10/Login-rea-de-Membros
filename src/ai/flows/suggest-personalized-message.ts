'use server';

/**
 * @fileOverview A personalized message suggestion AI agent.
 *
 * - suggestPersonalizedMessage - A function that suggests a personalized message based on the digital product name.
 * - SuggestPersonalizedMessageInput - The input type for the suggestPersonalizedMessage function.
 * - SuggestPersonalizedMessageOutput - The return type for the suggestPersonalizedMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPersonalizedMessageInputSchema = z.object({
  digitalProductName: z
    .string()
    .describe('The name of the digital product for which to generate a personalized message.'),
});
export type SuggestPersonalizedMessageInput = z.infer<typeof SuggestPersonalizedMessageInputSchema>;

const SuggestPersonalizedMessageOutputSchema = z.object({
  personalizedMessage: z
    .string()
    .describe('The suggested personalized message for the access link.'),
});
export type SuggestPersonalizedMessageOutput = z.infer<typeof SuggestPersonalizedMessageOutputSchema>;

export async function suggestPersonalizedMessage(
  input: SuggestPersonalizedMessageInput
): Promise<SuggestPersonalizedMessageOutput> {
  return suggestPersonalizedMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPersonalizedMessagePrompt',
  input: {schema: SuggestPersonalizedMessageInputSchema},
  output: {schema: SuggestPersonalizedMessageOutputSchema},
  prompt: `You are an AI assistant designed to suggest personalized messages for access links to digital products.

  Given the name of a digital product, generate a short, engaging, and customized message that encourages customers to access their purchase.

  Digital Product Name: {{{digitalProductName}}}
  Message:`,
});

const suggestPersonalizedMessageFlow = ai.defineFlow(
  {
    name: 'suggestPersonalizedMessageFlow',
    inputSchema: SuggestPersonalizedMessageInputSchema,
    outputSchema: SuggestPersonalizedMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
