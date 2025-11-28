'use server';

/**
 * @fileOverview Generates conversation titles based on the chat history.
 *
 * - generateConversationTitle - A function that generates a conversation title.
 * - GenerateConversationTitleInput - The input type for the generateConversationTitle function.
 * - GenerateConversationTitleOutput - The return type for the generateConversationTitle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConversationTitleInputSchema = z.object({
  chatHistory: z
    .string()
    .describe('The complete chat history of the current conversation.'),
});
export type GenerateConversationTitleInput = z.infer<
  typeof GenerateConversationTitleInputSchema
>;

const GenerateConversationTitleOutputSchema = z.object({
  title: z.string().describe('A suggested title for the conversation.'),
});
export type GenerateConversationTitleOutput = z.infer<
  typeof GenerateConversationTitleOutputSchema
>;

export async function generateConversationTitle(
  input: GenerateConversationTitleInput
): Promise<GenerateConversationTitleOutput> {
  return generateConversationTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConversationTitlePrompt',
  input: {schema: GenerateConversationTitleInputSchema},
  output: {schema: GenerateConversationTitleOutputSchema},
  prompt: `You are an AI assistant that suggests conversation titles based on the chat history.

Chat History:
{{chatHistory}}

Suggest a concise and descriptive title for this conversation:
Title:`,
});

const generateConversationTitleFlow = ai.defineFlow(
  {
    name: 'generateConversationTitleFlow',
    inputSchema: GenerateConversationTitleInputSchema,
    outputSchema: GenerateConversationTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
