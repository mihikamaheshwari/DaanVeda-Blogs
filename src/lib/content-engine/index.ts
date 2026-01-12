// lib/content-engine/index.ts
import { generateTopic } from './topic-generator';
import { generateArticle } from './article-generator';
import { generateAndUploadImage } from './image-generator';
// import { db } from '@/lib/firebase-admin'; // TODO: Enable when Firebase Admin is configured

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  category: string;
  tags: string[];
  featuredImageUrl: string;
  seoTitle: string;
  seoDescription: string;
  author: string;
  publishedAt: Date;
  status: 'draft' | 'published';
  isFeatured: boolean;
}

// Random author selection
function getRandomAuthor(): string {
  const authors = ['Mihika Maheshwari', 'Yameen Rafiqi', 'Irfaan Bashir', 'Tushar Nautiyal'];
  const randomIndex = Math.floor(Math.random() * authors.length);
  return authors[randomIndex];
}

export async function generateAndPublishPost(): Promise<BlogPost> {
  try {
    console.log('Starting autonomous content generation...');

    // Step 1: Generate topic
    console.log('Step 1: Generating topic...');
    const topic = await generateTopic();
    console.log('Generated topic:', topic);

    // Step 2: Generate article
    console.log('Step 2: Generating article...');
    const article = await generateArticle(topic);
    console.log('Generated article:', article.title);

    // Step 3: Generate and upload image
    console.log('Step 3: Generating and uploading image...');
    const featuredImageUrl = await generateAndUploadImage(topic, article.slug);
    console.log('Generated image URL:', featuredImageUrl);

    // Step 4: Create the blog post object
    const blogPost: BlogPost = {
      id: `ai-${Date.now()}`, // Temporary ID for demo
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      contentHtml: article.contentHtml,
      category: article.category,
      tags: article.tags,
      featuredImageUrl,
      seoTitle: article.seoTitle,
      seoDescription: article.seoDescription,
      author: getRandomAuthor(),
      publishedAt: new Date(),
      status: 'published',
      isFeatured: false
    };

    // Step 5: Save to Firestore (when Firebase Admin is configured)
    console.log('Step 5: Firebase Admin not configured - using temporary ID');
    // TODO: Uncomment when Firebase Admin is configured
    // const docRef = await db.collection('posts').add(blogPost);
    // blogPost.id = docRef.id;

    console.log('Successfully generated post:', blogPost.title);
    return blogPost;

  } catch (error) {
    console.error('Error in autonomous content generation:', error);
    throw error;
  }
}