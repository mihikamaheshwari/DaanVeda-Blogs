// lib/posts-data.ts
import { BlogPost } from './content-engine';
import { dummyPosts } from './dummy-data';

// Simple in-memory storage for generated posts
// In production, this would be replaced with database storage
let generatedPosts: BlogPost[] = [];

export function addGeneratedPost(post: BlogPost): void {
  // Add to the beginning of the array
  generatedPosts = [post, ...generatedPosts];
}

export function getAllPosts(): BlogPost[] {
  // Combine generated posts with dummy posts
  return [...generatedPosts, ...dummyPosts];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const allPosts = getAllPosts();
  console.log('Available posts:', allPosts.map(p => p.slug));
  console.log('Looking for slug:', slug);
  return allPosts.find(post => post.slug === slug);
}

export function removeGeneratedPost(id: string): void {
  generatedPosts = generatedPosts.filter(post => post.id !== id);
}

export function getGeneratedPosts(): BlogPost[] {
  return generatedPosts;
}