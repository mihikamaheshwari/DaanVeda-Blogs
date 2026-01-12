// lib/content-engine/article-generator.ts
import openai from '@/lib/openai';

export interface GeneratedArticle {
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  tags: string[];
  contentHtml: string;
  excerpt: string;
}

export async function generateArticle(topic: string): Promise<GeneratedArticle> {
  try {
    console.log('Generating article for topic:', topic);

    // Generate article metadata and content
    const completion = await openai.chat.completions.create({
      model: process.env.AZURE_DEPLOYMENT || 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert content writer for DaanVeda, a leading nonprofit knowledge platform in India. You write authoritative, well-researched articles that help nonprofits, donors, and CSR managers.

Write a comprehensive 2000-3000 word expert-level article on the given topic. The article should be:
- Actionable and practical
- Based on Indian nonprofit ecosystem context
- SEO-optimized
- Professional but engaging
- Rich with specific examples, strategies, and insights

Format the response as a JSON object with these exact fields:
{
  "title": "Article title (60-70 characters)",
  "seoTitle": "SEO title (50-60 characters)",
  "seoDescription": "Meta description (150-160 characters)",
  "category": "One of: Fundraising, CSR, Grant Writing, Digital Marketing, Impact Measurement, Technology, Policy",
  "tags": ["6-10 relevant tags"],
  "excerpt": "Compelling 2-sentence summary (120-150 characters)",
  "contentHtml": "Full article content in HTML format using <h2>, <h3>, <p>, <ul>, <li> tags. NO MARKDOWN. IMPORTANT: Use \\n for newlines in HTML content."
}

The contentHtml should include:
- Introduction paragraph
- 6-8 main sections with <h2> headings
- Subsections with <h3> headings where needed
- Bullet points with <ul>/<li> for lists
- Clear, scannable structure
- Conclusion with actionable takeaways

CRITICAL: Ensure all newlines in contentHtml are properly escaped as \\n for valid JSON.
Do not include any text outside the JSON object.`
        },
        {
          role: 'user',
          content: `Write an expert article about: ${topic}`
        }
      ],
      temperature: 0.7,
      max_tokens: 4000
    });

    const response = completion.choices[0]?.message?.content?.trim();
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    let articleData;
    try {
      // Clean the response to handle potential formatting issues
      let cleanedResponse = response.trim();
      
      // Remove markdown code blocks if present
      cleanedResponse = cleanedResponse.replace(/```json\s?/g, '').replace(/```\s?$/g, '');
      
      // Try to find JSON object in the response
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanedResponse = jsonMatch[0];
      }
      
      articleData = JSON.parse(cleanedResponse);
      
      // Validate required fields
      if (!articleData.title || !articleData.contentHtml) {
        throw new Error('Missing required fields in response');
      }
      
    } catch (e) {
      console.error('Failed to parse JSON response:', response);
      console.error('Parsing error:', e);
      throw new Error(`Invalid JSON response from OpenAI: ${e}`);
    }

    // Generate slug from title
    const slug = generateSlug(articleData.title);

    return {
      title: articleData.title,
      slug,
      seoTitle: articleData.seoTitle,
      seoDescription: articleData.seoDescription,
      category: articleData.category,
      tags: articleData.tags,
      contentHtml: articleData.contentHtml,
      excerpt: articleData.excerpt
    };

  } catch (error) {
    console.error('Error generating article:', error);
    throw new Error('Failed to generate article');
  }
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim()
    .substring(0, 100); // Limit length
}