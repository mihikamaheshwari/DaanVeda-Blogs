// app/api/toggle-featured/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { toggleFeatured } from '@/lib/posts-storage';

export async function POST(request: NextRequest) {
  try {
    const { postId } = await request.json();
    
    if (!postId) {
      return NextResponse.json(
        { error: 'Post ID is required' },
        { status: 400 }
      );
    }

    toggleFeatured(postId);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error toggling featured status:', error);
    return NextResponse.json(
      { error: 'Failed to toggle featured status' },
      { status: 500 }
    );
  }
}