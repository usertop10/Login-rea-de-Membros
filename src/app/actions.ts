'use server';

import { suggestPersonalizedMessage, SuggestPersonalizedMessageInput } from '@/ai/flows/suggest-personalized-message';

export async function suggestPersonalizedMessageAction(input: SuggestPersonalizedMessageInput) {
  try {
    const result = await suggestPersonalizedMessage(input);
    return result;
  } catch (error) {
    console.error('Error calling suggestPersonalizedMessage flow:', error);
    // Returning null allows the client to handle the error gracefully.
    return null;
  }
}
