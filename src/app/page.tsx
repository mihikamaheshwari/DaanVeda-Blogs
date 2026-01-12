import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { getFeaturedPosts } from '@/lib/posts-storage';

export default function Home() {
  const featuredPosts = getFeaturedPosts();
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                A Unified Platform for Driving
                <span className="text-blue-600 block">Your Fundraising Efforts</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Experience the power of AI-driven prospecting, outreach, and analysis.
                Our autonomous publishing platform creates expert content on NGO fundraising,
                CSR, and nonprofit technology to empower your mission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/blog" 
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                >
                  Explore Knowledge Hub
                </Link>
                <Link 
                  href="/admin" 
                  className="border border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-lg"
                >
                  Admin Panel
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts Section */}
        {featuredPosts.length > 0 && (
          <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Featured Content
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Hand-picked insights to help you drive meaningful change in the nonprofit sector
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredPosts.slice(0, 3).map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative h-32">
                      <Image
                        src={post.featuredImageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Featured
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium mr-3">
                          {post.category}
                        </span>
                        <span>{post.author}</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <Link 
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                      >
                        Read More
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {featuredPosts.length > 3 && (
                <div className="text-center mt-12">
                  <Link 
                    href="/blog" 
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    View All Featured Posts
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                AI-Powered Content Generation
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our autonomous system creates high-quality, expert-level content 
                without human intervention, covering the most important topics in nonprofit sector.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Autonomous Topic Selection */}
              <div className="text-center p-8 rounded-xl bg-blue-50 border border-blue-100">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Topic Selection</h3>
                <p className="text-gray-600">
                  AI analyzes trending topics, SEO potential, and audience needs to select 
                  the most impactful content ideas for nonprofit professionals.
                </p>
              </div>

              {/* Expert Content Creation */}
              <div className="text-center p-8 rounded-xl bg-green-50 border border-green-100">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Expert-Level Writing</h3>
                <p className="text-gray-600">
                  Generates comprehensive 2000-3000 word articles with actionable insights, 
                  real-world examples, and proven strategies for the Indian nonprofit sector.
                </p>
              </div>

              {/* Professional Images */}
              <div className="text-center p-8 rounded-xl bg-purple-50 border border-purple-100">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Imagery</h3>
                <p className="text-gray-600">
                  Creates stunning, professional hero images for each article using 
                  AI-generated visuals that perfectly match the content and brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Topics Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive Nonprofit Coverage
              </h2>
              <p className="text-xl text-gray-600">
                Our AI covers all aspects of the nonprofit ecosystem in India
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'NGO Fundraising',
                'Corporate CSR',
                'Grant Writing',
                'Donor Psychology',
                'Digital Outreach',
                'Nonprofit Technology',
                'Impact Measurement',
                'Indian Nonprofit Ecosystem'
              ].map((topic, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-gray-100 text-center hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-gray-900 mb-2">{topic}</h3>
                  <p className="text-gray-600 text-sm">Expert insights and actionable strategies</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-600">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Nonprofit Knowledge?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join thousands of nonprofit professionals who rely on DaanVeda for 
              the latest insights in fundraising, CSR, and social impact.
            </p>
            <Link 
              href="/blog" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg inline-block"
            >
              Start Reading Now
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
