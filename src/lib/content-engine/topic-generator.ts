// lib/content-engine/topic-generator.ts
import openai from '@/lib/openai';

export interface TopicScore {
  topic: string;
  seoScore: number;
  monetizationScore: number;
  authorityScore: number;
  totalScore: number;
}

export async function generateTopic(): Promise<string> {
  try {
    // Get 5 trending topics from OpenAI
    const completion = await openai.chat.completions.create({
      model: process.env.AZURE_DEPLOYMENT || 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert content strategist for DaanVeda, a nonprofit knowledge brand focused on:
- NGO fundraising strategies
- Corporate Social Responsibility (CSR)
- Grant writing and donor acquisition
- Donor psychology and behavior
- Digital outreach for nonprofits
- Nonprofit technology solutions
- Philanthropy trends in India
- Impact measurement and reporting
- Indian nonprofit ecosystem

Generate 5 trending, high-search-intent blog topics that would rank well on Google and attract nonprofit professionals, donors, and CSR managers. Focus on actionable, expert-level content that addresses real challenges in the Indian nonprofit sector.

Return exactly 5 topics, each on a new line, without numbering or bullets.`
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    const topics = completion.choices[0]?.message?.content?.trim().split('\n') || [];
    
    if (topics.length === 0) {
      throw new Error('No topics generated');
    }

    // Score each topic
    const scoredTopics: TopicScore[] = [];
    
    for (const topic of topics) {
      const score = await scoreTopic(topic.trim());
      scoredTopics.push(score);
    }

    // Sort by total score and return the best topic
    scoredTopics.sort((a, b) => b.totalScore - a.totalScore);
    
    console.log('Topic scores:', scoredTopics);
    
    return scoredTopics[0].topic;
  } catch (error) {
    console.error('Error generating topic:', error);
    throw new Error('Failed to generate topic');
  }
}

async function scoreTopic(topic: string): Promise<TopicScore> {
  try {
    const completion = await openai.chat.completions.create({
      model: process.env.AZURE_DEPLOYMENT || 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert SEO and content strategist for the nonprofit sector in India. Score the following topic on a scale of 1-10 for:

1. SEO Potential: How likely is this to rank well on Google? Consider search volume, competition, and keyword opportunities.
2. Monetization Potential: How likely is this to attract high-value readers (donors, CSR managers, grant makers)?
3. Authority Building: How much will this establish DaanVeda as a thought leader in nonprofit space?

Respond with ONLY three numbers separated by commas (SEO, Monetization, Authority). Example: 8,7,9`
        },
        {
          role: 'user',
          content: topic
        }
      ],
      temperature: 0.3,
      max_tokens: 50
    });

    const scoreString = completion.choices[0]?.message?.content?.trim() || '5,5,5';
    const scores = scoreString.split(',').map(s => parseInt(s.trim()) || 5);
    
    const [seoScore, monetizationScore, authorityScore] = scores;
    const totalScore = (seoScore + monetizationScore + authorityScore) / 3;

    return {
      topic,
      seoScore,
      monetizationScore,
      authorityScore,
      totalScore
    };
  } catch (error) {
    console.error('Error scoring topic:', error);
    return {
      topic,
      seoScore: 5,
      monetizationScore: 5,
      authorityScore: 5,
      totalScore: 5
    };
  }
}