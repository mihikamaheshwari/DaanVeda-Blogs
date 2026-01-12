// lib/content-engine/image-generator.ts
import openai from '@/lib/openai';
import { storage } from '@/lib/firebase-admin';

export async function generateAndUploadImage(
  topic: string, 
  slug: string
): Promise<string> {
  try {
    console.log('Generating AI image for topic:', topic);

    // First, generate a detailed prompt for the image
    const promptCompletion = await openai.chat.completions.create({
      model: process.env.AZURE_DEPLOYMENT || 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert at creating varied visual prompts for blog article headers. Generate a detailed image prompt that chooses the most appropriate visual style for the topic.

Choose the best visual approach:
- For analytical/data topics: Use charts, graphs, and statistical visualizations
- For process/workflow topics: Use step diagrams, flowcharts, and process illustrations
- For conceptual/abstract topics: Use conceptual illustrations and visual metaphors
- For educational/how-to topics: Use infographic layouts with icons and explanatory elements
- For strategic/business topics: Combine multiple visual elements as appropriate

The image should be:
- Professional and modern design aesthetic
- Clean visual hierarchy perfect for a blog header
- Relevant to the specific topic being discussed
- Use professional color scheme and typography
- Not too busy or cluttered
- Engaging and visually appealing

Return only the image prompt, no additional text.`
        },
        {
          role: 'user',
          content: `Create the most suitable visual for: ${topic}. For analytical topics use charts/graphs, for process topics use step diagrams, for conceptual topics use illustrations, for educational topics use infographics. Combine multiple visual elements when appropriate. Use professional design with clean, modern aesthetics.`
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    });

    const imagePrompt = promptCompletion.choices[0]?.message?.content?.trim();
    
    if (!imagePrompt) {
      console.log('Failed to generate image prompt, using stock image');
      return getStockImageForTopic(topic);
    }

    console.log('Generated image prompt:', imagePrompt);

    // Try to generate image using Azure OpenAI
    const imageResponse = await generateImageWithAzure(imagePrompt);
    
    if (imageResponse) {
      console.log('AI image generated successfully, converting to data URL');
      
      // Convert base64 to data URL for direct use
      const dataUrl = `data:image/png;base64,${imageResponse}`;
      return dataUrl;
    }

    // If AI image generation failed, use topic-specific stock image
    console.log('AI image generation failed, using topic-specific stock image for:', topic);
    return getStockImageForTopic(topic);

  } catch (error) {
    console.error('Error generating AI image:', error);
    // Return a topic-specific fallback image
    console.log('Using fallback stock image for:', topic);
    return getStockImageForTopic(topic);
  }
}

async function generateImageWithAzure(prompt: string): Promise<string | null> {
  try {
    // Check if Azure image generation is configured
    if (!process.env.AZURE_IMAGE_ENDPOINT || !process.env.AZURE_IMAGE_API_KEY) {
      console.log('Azure image generation not configured, skipping...');
      return null;
    }

    console.log('Calling Azure OpenAI image generation...');
    
    const response = await fetch(
      `${process.env.AZURE_IMAGE_ENDPOINT}?api-version=2024-02-01`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': process.env.AZURE_IMAGE_API_KEY,
        },
        body: JSON.stringify({
          prompt: `${prompt}. Professional website hero image style, clean and modern design, high quality, suitable for nonprofit blog header.`,
          size: '1024x1024',
          quality: 'high',
          n: 1
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Azure OpenAI API error: ${response.status} - ${errorText}`);
      return null;
    }

    const data = await response.json();
    console.log('Azure image generation successful, data structure:', Object.keys(data));
    
    // Azure OpenAI can return different formats, check various possibilities
    if (data.data && data.data[0]) {
      const imageData = data.data[0];
      console.log('Image data structure:', Object.keys(imageData));
      
      // Try different possible response formats
      if (imageData.b64_json) {
        return imageData.b64_json;
      }
      if (imageData.url) {
        console.log('Received image URL instead of base64, downloading...');
        try {
          const imageResponse = await fetch(imageData.url);
          const imageBuffer = await imageResponse.arrayBuffer();
          const base64Image = Buffer.from(imageBuffer).toString('base64');
          return base64Image;
        } catch (error) {
          console.error('Failed to download image from URL:', error);
          return null;
        }
      }
    }
    
    console.log('Unexpected response structure:', data);
    return null;
  } catch (error) {
    console.error('Error calling Azure OpenAI image generation:', error);
    return null;
  }
}

function getStockImageForTopic(topic: string): string {
  const topicLower = topic.toLowerCase();
  
  // Map topics to appropriate stock images with more variety
  if (topicLower.includes('fundraising') || topicLower.includes('donation') || topicLower.includes('funding')) {
    const fundraisingImages = [
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1792&h=1024&fit=crop&auto=format', // Hands with coins
      'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1792&h=1024&fit=crop&auto=format', // Donation jar
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1792&h=1024&fit=crop&auto=format', // Charity hands
      'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=1792&h=1024&fit=crop&auto=format', // Community giving
    ];
    return fundraisingImages[Math.floor(Math.random() * fundraisingImages.length)];
  } 
  
  else if (topicLower.includes('csr') || topicLower.includes('corporate') || topicLower.includes('compliance')) {
    const corporateImages = [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1792&h=1024&fit=crop&auto=format', // Business meeting
      'https://images.unsplash.com/photo-1560472355-536de3962603?w=1792&h=1024&fit=crop&auto=format', // Corporate handshake
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1792&h=1024&fit=crop&auto=format', // Office collaboration
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1792&h=1024&fit=crop&auto=format', // Professional team
    ];
    return corporateImages[Math.floor(Math.random() * corporateImages.length)];
  } 
  
  else if (topicLower.includes('grant') || topicLower.includes('writing') || topicLower.includes('proposal')) {
    const grantImages = [
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1792&h=1024&fit=crop&auto=format', // Writing/documents
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1792&h=1024&fit=crop&auto=format', // Desk with papers
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1792&h=1024&fit=crop&auto=format', // Planning session
      'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1792&h=1024&fit=crop&auto=format', // Strategic planning
    ];
    return grantImages[Math.floor(Math.random() * grantImages.length)];
  } 
  
  else if (topicLower.includes('digital') || topicLower.includes('technology') || topicLower.includes('online') || topicLower.includes('outreach')) {
    const digitalImages = [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1792&h=1024&fit=crop&auto=format', // Tech collaboration
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1792&h=1024&fit=crop&auto=format', // Team with laptops
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1792&h=1024&fit=crop&auto=format', // Digital analytics
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1792&h=1024&fit=crop&auto=format', // Modern workspace
    ];
    return digitalImages[Math.floor(Math.random() * digitalImages.length)];
  } 
  
  else if (topicLower.includes('impact') || topicLower.includes('measurement') || topicLower.includes('data') || topicLower.includes('reporting')) {
    const impactImages = [
      'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1792&h=1024&fit=crop&auto=format', // Charts and graphs
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1792&h=1024&fit=crop&auto=format', // Data analysis
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1792&h=1024&fit=crop&auto=format', // Analytics dashboard
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1792&h=1024&fit=crop&auto=format', // Research and metrics
    ];
    return impactImages[Math.floor(Math.random() * impactImages.length)];
  } 
  
  else if (topicLower.includes('donor') || topicLower.includes('psychology') || topicLower.includes('engagement') || topicLower.includes('retention')) {
    const donorImages = [
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1792&h=1024&fit=crop&auto=format', // People connecting
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1792&h=1024&fit=crop&auto=format', // Community engagement
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1792&h=1024&fit=crop&auto=format', // Group discussion
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1792&h=1024&fit=crop&auto=format', // Helping hands
    ];
    return donorImages[Math.floor(Math.random() * donorImages.length)];
  } 
  
  else if (topicLower.includes('nonprofit') || topicLower.includes('ngo') || topicLower.includes('charity') || topicLower.includes('volunteer')) {
    const nonprofitImages = [
      'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=1792&h=1024&fit=crop&auto=format', // Community service
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1792&h=1024&fit=crop&auto=format', // Helping hands
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1792&h=1024&fit=crop&auto=format', // Community gathering
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1792&h=1024&fit=crop&auto=format', // Volunteer work
    ];
    return nonprofitImages[Math.floor(Math.random() * nonprofitImages.length)];
  } 
  
  else if (topicLower.includes('india') || topicLower.includes('indian')) {
    const indiaImages = [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1792&h=1024&fit=crop&auto=format', // Indian community
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1792&h=1024&fit=crop&auto=format', // Indian professionals
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1792&h=1024&fit=crop&auto=format', // Diverse team
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1792&h=1024&fit=crop&auto=format', // Social impact
    ];
    return indiaImages[Math.floor(Math.random() * indiaImages.length)];
  } 
  
  else {
    // Default nonprofit/social impact images
    const defaultImages = [
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1792&h=1024&fit=crop&auto=format', // Helping hands
      'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=1792&h=1024&fit=crop&auto=format', // Community
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1792&h=1024&fit=crop&auto=format', // People together
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1792&h=1024&fit=crop&auto=format', // Social impact
    ];
    return defaultImages[Math.floor(Math.random() * defaultImages.length)];
  }
}