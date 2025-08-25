import Link from "next/link"
import { ArrowLeft, Calendar, Clock, Facebook, Linkedin, Twitter, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Sample blog posts data (same as in blog/page.tsx)
const blogPosts = [
  {
    id: 1,
    title: "The Benefits of Regular Yoga Practice for Mental Health",
    excerpt:
      "Discover how incorporating yoga into your daily routine can significantly improve your mental wellbeing and reduce stress levels.",
    content: `
      <p>In today's fast-paced world, mental health challenges are increasingly common. Stress, anxiety, and depression affect millions of people worldwide, leading many to seek natural and holistic approaches to improve their mental wellbeing. One such approach that has gained significant scientific backing is the practice of yoga.</p>
      
      <h2>How Yoga Affects the Brain</h2>
      
      <p>Research has shown that regular yoga practice can lead to measurable changes in brain structure and function. MRI studies have demonstrated increased gray matter volume in areas of the brain associated with self-awareness, attention, and emotional regulation among long-term yoga practitioners.</p>
      
      <p>The practice of yoga stimulates the parasympathetic nervous system—often called the "rest and digest" system—which counteracts the stress response and promotes relaxation. This activation helps reduce cortisol levels (the primary stress hormone) and increases the production of GABA, a neurotransmitter that helps regulate anxiety.</p>
      
      <h2>Yoga for Anxiety and Depression</h2>
      
      <p>Multiple clinical studies have found yoga to be effective in reducing symptoms of anxiety and depression. A meta-analysis published in the Journal of Psychiatric Research found that yoga can be considered a complementary treatment option for major psychiatric disorders.</p>
      
      <p>The combination of physical postures (asanas), breathing techniques (pranayama), and meditation creates a comprehensive approach that addresses mental health on multiple levels:</p>
      
      <ul>
        <li>Physical postures release tension stored in the body</li>
        <li>Controlled breathing calms the nervous system</li>
        <li>Meditation practices help break cycles of negative thinking</li>
      </ul>
      
      <h2>Mindfulness and Present-Moment Awareness</h2>
      
      <p>One of the core benefits of yoga for mental health is the development of mindfulness—the practice of paying attention to the present moment without judgment. This skill, cultivated through yoga, helps practitioners observe their thoughts and emotions without becoming overwhelmed by them.</p>
      
      <p>Research from Harvard Medical School suggests that mindfulness practices can actually change how the brain processes emotions and thoughts, making practitioners less reactive to stressors and more resilient in the face of challenges.</p>
      
      <h2>Incorporating Yoga into Your Routine</h2>
      
      <p>The good news is that you don't need to practice for hours each day to experience the mental health benefits of yoga. Studies suggest that even short, regular sessions can make a significant difference. Here are some tips for incorporating yoga into your routine:</p>
      
      <ul>
        <li>Start with just 10-15 minutes per day</li>
        <li>Choose a consistent time to practice</li>
        <li>Begin with gentle forms of yoga if you're new to the practice</li>
        <li>Focus on the breath, even in simple poses</li>
        <li>Consider joining a class for proper guidance and community support</li>
      </ul>
      
      <h2>Conclusion</h2>
      
      <p>As research continues to validate what practitioners have known for thousands of years, yoga is increasingly being recognized as a valuable tool for mental health. Whether you're dealing with specific mental health challenges or simply looking to enhance your overall wellbeing, a regular yoga practice offers a natural, accessible approach to cultivating a healthier mind.</p>
      
      <p>Remember that yoga is not a replacement for professional mental health treatment when needed, but rather a complementary practice that can enhance overall mental wellbeing and quality of life.</p>
    `,
    author: {
      name: "Sarah Johnson",
      role: "Lead Yoga Instructor",
      avatar: "/placeholder.svg?height=50&width=50",
      bio: "Sarah Johnson is a certified yoga instructor with over 15 years of experience. She specializes in therapeutic yoga and has conducted research on the mental health benefits of regular yoga practice.",
    },
    date: "June 15, 2023",
    readTime: "5 min read",
    category: "Mental Wellness",
    image: "/placeholder.svg?height=400&width=800",
    featured: true,
  },
  {
    id: 2,
    title: "5 Yoga Poses to Relieve Back Pain",
    excerpt:
      "These gentle yoga poses can help alleviate chronic back pain and improve spinal health when practiced regularly.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Dr. Michael Chen",
      role: "Therapeutic Yoga Specialist",
      avatar: "/placeholder.svg?height=50&width=50",
      bio: "Dr. Michael Chen combines his medical expertise with yoga practice to create specialized programs for individuals with chronic pain and mobility issues.",
    },
    date: "May 28, 2023",
    readTime: "7 min read",
    category: "Therapeutic Yoga",
    image: "/placeholder.svg?height=400&width=800",
    featured: false,
  },
  // Other blog posts...
]

// Function to get related posts (excluding the current post)
const getRelatedPosts = (currentPostId: number, category: string) => {
  return blogPosts.filter((post) => post.id !== currentPostId && post.category === category).slice(0, 3)
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const postId = Number.parseInt(params.id)
  const post = blogPosts.find((post) => post.id === postId)

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold text-teal-700 dark:text-teal-300">Post not found</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-4">The blog post you're looking for doesn't exist.</p>
        <Button asChild className="bg-teal-600 hover:bg-teal-700">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>
      </div>
    )
  }

  const relatedPosts = getRelatedPosts(postId, post.category)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-teal-50 to-white dark:from-teal-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8">
            <Link
              href="/blog"
              className="flex items-center text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </div>
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <Badge className="bg-teal-600">{post.category}</Badge>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-teal-700 dark:text-teal-300">
                {post.title}
              </h1>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">{post.excerpt}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="bg-teal-100 text-teal-700">
                  {post.author.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{post.author.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{post.author.role}</p>
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Calendar className="mr-1 h-4 w-4" />
              <span>{post.date}</span>
              <span className="mx-2">•</span>
              <Clock className="mr-1 h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="w-full bg-white dark:bg-background">
        <div className="container px-4 md:px-6 -mt-12">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>

      {/* Article Content */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <article className="prose prose-teal max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </article>

              {/* Tags */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-teal-700 dark:text-teal-300 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {["Yoga", "Mental Health", "Wellness", "Mindfulness", "Stress Relief"].map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-teal-200 text-teal-700 dark:border-teal-800 dark:text-teal-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-teal-700 dark:text-teal-300 mb-2">Share this article</h3>
                <div className="flex space-x-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Facebook className="h-4 w-4" />
                    <span className="sr-only">Share on Facebook</span>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Twitter className="h-4 w-4" />
                    <span className="sr-only">Share on Twitter</span>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Linkedin className="h-4 w-4" />
                    <span className="sr-only">Share on LinkedIn</span>
                  </Button>
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-12 p-6 bg-teal-50 dark:bg-teal-950/30 rounded-lg">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={post.author.avatar} alt={post.author.name} />
                    <AvatarFallback className="bg-teal-100 text-teal-700">
                      {post.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-teal-700 dark:text-teal-300">About {post.author.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{post.author.role}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{post.author.bio}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* Related Posts */}
              <div>
                <h3 className="text-xl font-bold text-teal-700 dark:text-teal-300 mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Card key={relatedPost.id} className="border-teal-100 dark:border-teal-800">
                      <div className="flex space-x-4">
                        <img
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          className="w-20 h-20 object-cover rounded-l-lg"
                        />
                        <div className="py-2 pr-2">
                          <h4 className="font-medium text-sm line-clamp-2 text-teal-700 dark:text-teal-300">
                            <Link href={`/blog/${relatedPost.id}`}>{relatedPost.title}</Link>
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{relatedPost.date}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xl font-bold text-teal-700 dark:text-teal-300 mb-4">Categories</h3>
                <div className="space-y-2">
                  {[
                    "Mental Wellness",
                    "Therapeutic Yoga",
                    "Meditation",
                    "Sleep & Wellness",
                    "Prenatal Yoga",
                    "Yoga Science",
                  ].map((category, index) => (
                    <Link
                      key={index}
                      href={`/blog/category/${category.toLowerCase().replace(/\s+/g, "-")}`}
                      className="flex items-center justify-between p-2 rounded hover:bg-teal-50 dark:hover:bg-teal-950/30"
                    >
                      <span className="text-gray-700 dark:text-gray-300">{category}</span>
                      <Badge variant="outline" className="text-xs">
                        {Math.floor(Math.random() * 20) + 1}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <Card className="border-teal-100 dark:border-teal-800">
                <CardHeader>
                  <CardTitle className="text-teal-700 dark:text-teal-300">Subscribe to Our Newsletter</CardTitle>
                  <CardDescription>Get the latest yoga and wellness articles delivered to your inbox.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full p-2 border rounded-md dark:bg-background"
                    />
                    <Button className="w-full bg-teal-600 hover:bg-teal-700">Subscribe</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* More Articles Section */}
      <section className="w-full py-12 md:py-24 bg-teal-50 dark:bg-teal-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-teal-700 dark:text-teal-300">
                More Articles You Might Enjoy
              </h2>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Continue your wellness journey with these hand-picked articles.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts
              .filter((p) => p.id !== postId)
              .slice(0, 3)
              .map((post) => (
                <Card key={post.id} className="flex flex-col h-full border-teal-100 dark:border-teal-800">
                  <div className="relative">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 bg-teal-600">{post.category}</Badge>
                  </div>
                  <CardHeader className="pb-0">
                    <CardTitle className="text-xl text-teal-700 dark:text-teal-300">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow py-4">
                    <CardDescription className="mb-4">{post.excerpt}</CardDescription>
                  </CardContent>
                  <CardContent className="pt-0">
                    <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                      <Link href={`/blog/${post.id}`}>
                        Read Article <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 bg-teal-600 dark:bg-teal-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Ready to Experience the Benefits of Yoga?
              </h2>
              <p className="max-w-[900px] text-teal-100 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join our community today and discover the perfect yoga practice for your unique needs.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild className="bg-white text-teal-600 hover:bg-teal-50">
                <Link href="/signup">
                  Sign Up Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="border-white text-white hover:bg-teal-700">
                <Link href="/courses">View Our Classes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
