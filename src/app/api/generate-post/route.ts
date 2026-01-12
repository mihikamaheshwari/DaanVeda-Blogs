// app/api/generate-post/route.ts
import { generateAndPublishPost } from '@/lib/content-engine';
import { addGeneratedPost } from '@/lib/posts-storage';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    console.log('Starting post generation...');
    const post = await generateAndPublishPost();
    
    // Add to our in-memory data store
    addGeneratedPost(post);
    
    return NextResponse.json(post);
  } catch (error) {
    console.error('Error in generate-post API:', error);
    return NextResponse.json(
      { error: 'Failed to generate post' },
      { status: 500 }
    );
  }
}