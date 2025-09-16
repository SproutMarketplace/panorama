// SummarizeCentristView story implementation.
'use server';
/**
 * @fileOverview Summarizes news articles from different sources to provide a centrist view of a topic.
 *
 * - summarizeCentristView - A function that takes in news articles and returns a centrist summary.
 * - SummarizeCentristViewInput - The input type for the summarizeCentristView function.
 * - SummarizeCentristViewOutput - The return type for the summarizeCentristView function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCentristViewInputSchema = z.object({
  articles: z.array(
    z.object({
      title: z.string().describe('Title of the article'),
      source: z.string().describe('Source of the article'),
      content: z.string().describe('Content of the article'),
      bias: z.number().describe('Bias score of the article source'),
    })
  ).describe('Array of news articles from different sources.'),
});
export type SummarizeCentristViewInput = z.infer<typeof SummarizeCentristViewInputSchema>;

const SummarizeCentristViewOutputSchema = z.object({
  summary: z.string().describe('A synthesized, centrist summary of the news articles.'),
});
export type SummarizeCentristViewOutput = z.infer<typeof SummarizeCentristViewOutputSchema>;

export async function summarizeCentristView(input: SummarizeCentristViewInput): Promise<SummarizeCentristViewOutput> {
  return summarizeCentristViewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCentristViewPrompt',
  input: {schema: SummarizeCentristViewInputSchema},
  output: {schema: SummarizeCentristViewOutputSchema},
  prompt: `You are an AI assistant that analyzes news articles from different sources and provides a summarized, centrist view of the topic.

  Analyze the following articles and identify common facts and themes to create a synthesized, unbiased summary.

  {% for article in articles %}
  Source: {{article.source}} (Bias: {{article.bias}})
  Title: {{article.title}}
  Content: {{article.content}}
  {% endfor %}

  Focus on presenting the core facts without leaning towards any particular bias. The summary should be easily understandable by a general audience.

  SUMMARY:
  `,
});

const summarizeCentristViewFlow = ai.defineFlow(
  {
    name: 'summarizeCentristViewFlow',
    inputSchema: SummarizeCentristViewInputSchema,
    outputSchema: SummarizeCentristViewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
