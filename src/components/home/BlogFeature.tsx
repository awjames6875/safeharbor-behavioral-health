import Link from 'next/link'
import { blogPosts } from '@/data/blogPosts'

export default function BlogFeature() {
  // Get featured posts or first 3 posts
  const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 3)
  const displayPosts = featuredPosts.length >= 3 ? featuredPosts : blogPosts.slice(0, 3)

  const categories = [
    { name: 'Child', slug: 'child', color: 'bg-teal-600/10 text-teal-600' },
    { name: 'Teen', slug: 'teen', color: 'bg-navy-100 text-navy-800' },
    { name: 'Parents', slug: 'parents', color: 'bg-navy-50 text-navy-700' },
    { name: 'Body & Brain', slug: 'body-brain', color: 'bg-cream-100 text-navy-800' },
  ]

  return (
    <section className="py-24 bg-cream-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 mb-4">
              Mental Health Resources & Insights
            </h2>
            <p className="text-lg text-navy-600 max-w-3xl mx-auto">
              Expert guidance from our mental health professionals to support your family's wellbeing. 
              Discover practical tips, strategies, and insights for helping children and teens thrive.
            </p>
          </div>

          {/* Featured Articles */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {displayPosts.map((post) => (
              <article key={post.slug} className="group">
                <Link href={`/blog/${post.slug}`}>
                  <div className="soft-card !p-0 overflow-hidden h-full">
                    {/* Article Image/Icon */}
                    <div className="aspect-video bg-teal-600/10 flex items-center justify-center">
                      <div className="text-teal-600 text-5xl">
                        {post.icon}
                      </div>
                    </div>
                    
                    {/* Article Content */}
                    <div className="p-6">
                      {/* Category and Read Time */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          categories.find(cat => cat.slug === post.category)?.color || 'bg-gray-100 text-gray-800'
                        }`}>
                          {categories.find(cat => cat.slug === post.category)?.name || post.category}
                        </span>
                        <span className="text-gray-500 text-sm">{post.readTime}</span>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-navy-800 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      {/* Excerpt */}
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      {/* Author and Date */}
                      <div className="flex items-center text-sm text-gray-500">
                        <span>By {post.author.split(',')[0]}</span>
                        <span className="mx-2">•</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <p className="text-navy-600 mb-6">
              Explore more helpful articles and mental health resources
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="btn-primary"
              >
                View All Articles
              </Link>
              <Link
                href="/contact"
                className="btn-secondary"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}