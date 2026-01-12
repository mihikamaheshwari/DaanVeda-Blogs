// app/blog/page.tsx
import { BlogPost } from '@/lib/content-engine';
import { getAllPosts } from '@/lib/posts-storage';
import BlogCard from '@/components/blog/BlogCard';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';

async function getBlogPosts(): Promise<BlogPost[]> {
  // Return all posts (dummy + generated)
  return getAllPosts();
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const featuredPost = posts.find(post => post.isFeatured && post.status === 'published');
  const otherPosts = posts.filter(post => !post.isFeatured || post.status !== 'published');

  const categories = ['All', 'Fundraising', 'CSR', 'Grant Writing', 'Digital Marketing', 'Technology', 'Policy'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            DaanVeda <span className="text-blue-600">Blogs</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights for nonprofit professionals. Comprehensive guidance on fundraising, 
            CSR, and social impact for organizations making a difference.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
            <BlogCard post={featuredPost} featured={true} />
          </div>
        )}

        {/* Recent Posts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Posts</h2>
          {otherPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600">Amazing content coming soon!</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}