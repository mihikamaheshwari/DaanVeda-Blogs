// scripts/publish.js
const { generateAndPublishPost } = require('../src/lib/content-engine');

async function main() {
  try {
    console.log('🤖 DaanVeda Autonomous Publishing System');
    console.log('=====================================');
    console.log('Starting autonomous content generation...\n');

    const post = await generateAndPublishPost();

    console.log('\n✅ Successfully generated and published new post!');
    console.log('📝 Post Details:');
    console.log(`   Title: ${post.title}`);
    console.log(`   Category: ${post.category}`);
    console.log(`   Slug: ${post.slug}`);
    console.log(`   Tags: ${post.tags.join(', ')}`);
    console.log(`   Published: ${post.publishedAt.toISOString()}`);
    console.log(`   Image: ${post.featuredImageUrl}`);
    console.log(`   URL: https://daanveda.com/blog/${post.slug}`);
    
  } catch (error) {
    console.error('❌ Error generating post:', error);
    process.exit(1);
  }
}

// Run the script
main();

module.exports = { main };