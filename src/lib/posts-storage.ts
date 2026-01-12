// lib/posts-storage.ts
import fs from 'fs';
import path from 'path';
import { BlogPost } from './content-engine';
import { dummyPosts } from './dummy-data';

const POSTS_FILE = path.join(process.cwd(), 'data', 'generated-posts.json');

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.dirname(POSTS_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Load generated posts from file
function loadGeneratedPosts(): BlogPost[] {
  try {
    ensureDataDir();
    console.log('Checking for posts file:', POSTS_FILE);
    if (fs.existsSync(POSTS_FILE)) {
      console.log('Posts file exists, reading...');
      const data = fs.readFileSync(POSTS_FILE, 'utf8');
      console.log('File data length:', data.length);
      const posts = JSON.parse(data);
      console.log('Parsed posts count:', posts.length);
      // Convert date strings back to Date objects
      const processedPosts = posts.map((post: any) => ({
        ...post,
        publishedAt: new Date(post.publishedAt)
      }));
      console.log('Processed posts count:', processedPosts.length);
      return processedPosts;
    } else {
      console.log('Posts file does not exist');
    }
  } catch (error) {
    console.error('Error loading generated posts:', error);
  }
  console.log('Returning empty array');
  return [];
}

// Save generated posts to file
function saveGeneratedPosts(posts: BlogPost[]) {
  try {
    ensureDataDir();
    fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.error('Error saving generated posts:', error);
  }
}

export function addGeneratedPost(post: BlogPost): void {
  const posts = loadGeneratedPosts();
  posts.unshift(post); // Add to beginning
  saveGeneratedPosts(posts);
}

export function getAllPosts(): BlogPost[] {
  const generatedPosts = loadGeneratedPosts();
  console.log('Generated posts loaded:', generatedPosts.length);
  console.log('Generated post slugs:', generatedPosts.map(p => p.slug));
  console.log('Dummy posts:', dummyPosts.length);
  console.log('Dummy post slugs:', dummyPosts.map(p => p.slug));
  const allPosts = [...generatedPosts, ...dummyPosts];
  console.log('Combined posts:', allPosts.length);
  return allPosts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const generatedPosts = loadGeneratedPosts();
  const allPosts = [...generatedPosts, ...dummyPosts];
  console.log('getPostBySlug - Loaded generated posts count:', generatedPosts.length);
  console.log('getPostBySlug - Generated post slugs:', generatedPosts.map(p => p.slug));
  console.log('getPostBySlug - Total posts count:', allPosts.length);
  console.log('getPostBySlug - Available posts:', allPosts.map(p => `${p.slug} (${p.title.substring(0, 50)}...)`));
  console.log('getPostBySlug - Looking for slug:', slug);
  const found = allPosts.find(post => post.slug === slug);
  console.log('getPostBySlug - Found post:', found ? 'YES' : 'NO');
  return found;
}

export function removeGeneratedPost(id: string): void {
  const posts = loadGeneratedPosts();
  const filtered = posts.filter(post => post.id !== id);
  saveGeneratedPosts(filtered);
}

export function getFeaturedPosts(): BlogPost[] {
  const generatedPosts = loadGeneratedPosts();
  const allPosts = [...generatedPosts, ...dummyPosts];
  return allPosts.filter(post => post.isFeatured && post.status === 'published');
}

export function toggleFeatured(postId: string): void {
  const posts = loadGeneratedPosts();
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex !== -1) {
    posts[postIndex].isFeatured = !posts[postIndex].isFeatured;
    saveGeneratedPosts(posts);
  }
}