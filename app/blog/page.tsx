import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "The Benefits of Regular Yoga Practice for Mental Health",
    excerpt:
      "Discover how incorporating yoga into your daily routine can significantly improve your mental wellbeing and reduce stress levels.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Sarah Johnson",
      role: "Lead Yoga Instructor",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    date: "June 15, 2023",
    readTime: "5 min read",
    category: "Mental Wellness",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop",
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
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    date: "May 28, 2023",
    readTime: "7 min read",
    category: "Therapeutic Yoga",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1820&auto=format&fit=crop",
    featured: false,
  },
  {
    id: 3,
    title: "Mindfulness Meditation: A Beginner's Guide",
    excerpt:
      "Learn the basics of mindfulness meditation and how to incorporate this powerful practice into your daily life.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Emma Williams",
      role: "Meditation Coach",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    date: "April 12, 2023",
    readTime: "6 min read",
    category: "Meditation",
    image: "https://images.unsplash.com/photo-1536623975707-c4b3b2af565d?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    id: 4,
    title: "The Connection Between Yoga and Better Sleep",
    excerpt:
      "Explore how regular yoga practice can improve sleep quality and help overcome insomnia and other sleep disorders.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Lisa Chen",
      role: "Yoga Instructor",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    date: "March 5, 2023",
    readTime: "4 min read",
    category: "Sleep & Wellness",
    image: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    id: 5,
    title: "Yoga for Pregnancy: Safe Practices for Each Trimester",
    excerpt: "A comprehensive guide to practicing yoga safely during pregnancy, with modifications for each trimester.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Maria Gonzalez",
      role: "Prenatal Yoga Specialist",
      avatar: "https://randomuser.me/api/portraits/women/54.jpg",
    },
    date: "February 18, 2023",
    readTime: "8 min read",
    category: "Prenatal Yoga",
    image: "https://images.unsplash.com/photo-1517637382994-f02da38c6728?q=80&w=2036&auto=format&fit=crop",
    featured: false,
  },
  {
    id: 6,
    title: "The Science Behind Yoga: How It Changes Your Brain",
    excerpt:
      "Recent scientific research reveals how yoga practice physically changes brain structure and function for better mental health.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    author: {
      name: "Dr. James Wilson",
      role: "Neuroscientist & Yoga Practitioner",
      avatar: "https://randomuser.me/api/portraits/men/42.jpg",
    },
    date: "January 30, 2023",
    readTime: "10 min read",
    category: "Yoga Science",
    image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=2071&auto=format&fit=crop",
    featured: false,
  },
]

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-teal-50 to-white dark:from-teal-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-teal-700 dark:text-teal-300">
                Yoga & Wellness Blog
              </h1>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Insights, tips, and guidance for your yoga journey and holistic well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="w-full py-8 bg-white dark:bg-background border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-auto flex items-center gap-2">
              <div className="relative w-full md:w-80">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="w-full pl-8 bg-white dark:bg-background"
                />
              </div>
            </div>
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="mental-wellness">Mental Wellness</SelectItem>
                  <SelectItem value="therapeutic">Therapeutic Yoga</SelectItem>
                  <SelectItem value="meditation">Meditation</SelectItem>
                  <SelectItem value="sleep">Sleep & Wellness</SelectItem>
                  <SelectItem value="prenatal">Prenatal Yoga</SelectItem>
                  <SelectItem value="science">Yoga Science</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post Section */}
      {featuredPost && (
        <section className="w-full py-12 bg-white dark:bg-background">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-300 mb-8">Featured Article</h2>
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
              <div className="overflow-hidden rounded-lg">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-auto object-cover transition-all hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <Badge className="bg-teal-600">{featuredPost.category}</Badge>
                  <h3 className="text-3xl font-bold text-teal-700 dark:text-teal-300">{featuredPost.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400">{featuredPost.excerpt}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage
                      src={featuredPost.author.avatar || "/placeholder.svg"}
                      alt={featuredPost.author.name}
                    />
                    <AvatarFallback className="bg-teal-100 text-teal-700">
                      {featuredPost.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{featuredPost.author.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{featuredPost.author.role}</p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{featuredPost.date}</span>
                  <span className="mx-2">•</span>
                  <Clock className="mr-1 h-4 w-4" />
                  <span>{featuredPost.readTime}</span>
                </div>
                <Button asChild className="w-fit bg-teal-600 hover:bg-teal-700">
                  <Link href={`/blog/${featuredPost.id}`}>
                    Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="w-full py-12 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-300 mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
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
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                      <AvatarFallback className="bg-teal-100 text-teal-700">
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-sm">
                      <p className="font-medium">{post.author.name}</p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="mr-1 h-4 w-4" />
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <Clock className="mr-1 h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <Button
                      variant="ghost"
                      asChild
                      className="text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 p-0"
                    >
                      <Link href={`/blog/${post.id}`}>
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-12 md:py-24 bg-teal-50 dark:bg-teal-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-teal-700 dark:text-teal-300">
                Subscribe to Our Newsletter
              </h2>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Get the latest yoga and wellness articles, tips, and special offers delivered to your inbox.
              </p>
            </div>
            <div className="w-full max-w-md space-y-2">
              <form className="flex space-x-2">
                <Input className="flex-1" placeholder="Enter your email" type="email" required />
                <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-teal-700 dark:text-teal-300">
                Explore by Category
              </h2>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Discover articles tailored to your specific interests and wellness goals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                name: "Mental Wellness",
                icon: "🧠",
                count: 12,
              },
              {
                name: "Therapeutic Yoga",
                icon: "🧘‍♀️",
                count: 8,
              },
              {
                name: "Meditation",
                icon: "✨",
                count: 15,
              },
              {
                name: "Sleep & Wellness",
                icon: "😴",
                count: 6,
              },
              {
                name: "Prenatal Yoga",
                icon: "🤰",
                count: 9,
              },
              {
                name: "Yoga Science",
                icon: "🔬",
                count: 7,
              },
            ].map((category, index) => (
              <Link
                key={index}
                href={`/blog/category/${category.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex flex-col items-center justify-center p-6 rounded-lg border border-teal-100 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/30 transition-colors"
              >
                <span className="text-3xl mb-2">{category.icon}</span>
                <h3 className="text-sm font-medium text-teal-700 dark:text-teal-300">{category.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{category.count} articles</p>
              </Link>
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
