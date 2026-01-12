// app/api/featured-posts/route.ts
import { NextResponse } from 'next/server';
import { getFeaturedPosts } from '@/lib/posts-storage';

export async function GET() {
  try {
    const featuredPosts = getFeaturedPosts();
    return NextResponse.json(featuredPosts);
  } catch (error) {
    console.error('Error fetching featured posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch featured posts' },
      { status: 500 }
    );
  }
}