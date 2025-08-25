import Link from "next/link"
import { ArrowRight, Calendar, Heart, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Testimonials } from "@/components/testimonials"
import { PopularCourses } from "@/components/popular-courses"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-sage-50 to-white dark:from-sage-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary dark:text-primary">
                  Find Balance, Peace & Wellness
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Our holistic approach combines ancient yoga traditions with modern healthcare practices to help you
                  achieve optimal physical and mental wellbeing.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/courses">
                    Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <img
              alt="Peaceful yoga practice"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              height="550"
              src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=1000&auto=format&fit=crop"
              width="800"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Our Philosophy
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                At our Yoga Healthcare Center, we believe in the transformative power of yoga to heal, strengthen, and
                bring balance to your life. Our mission is to create a nurturing environment where everyone can discover
                their path to wellness through mindful practice.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-12 mt-12">
            <Card className="border-sage-100 dark:border-sage-800">
              <CardHeader className="pb-2">
                <Heart className="h-8 w-8 text-primary dark:text-primary" />
                <CardTitle className="mt-2">Holistic Healing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We address the whole person—mind, body, and spirit—to promote complete wellness and healing.
                </p>
              </CardContent>
            </Card>
            <Card className="border-sage-100 dark:border-sage-800">
              <CardHeader className="pb-2">
                <Users className="h-8 w-8 text-primary dark:text-primary" />
                <CardTitle className="mt-2">Inclusive Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We welcome practitioners of all levels, ages, and backgrounds to join our supportive yoga family.
                </p>
              </CardContent>
            </Card>
            <Card className="border-sage-100 dark:border-sage-800">
              <CardHeader className="pb-2">
                <Calendar className="h-8 w-8 text-primary dark:text-primary" />
                <CardTitle className="mt-2">Consistent Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We encourage regular, mindful practice as the foundation for lasting transformation and growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-sage-50 dark:bg-sage-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Popular Courses
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover our most loved yoga courses, designed to meet you wherever you are on your wellness journey.
              </p>
            </div>
          </div>
          <PopularCourses />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                What Our Students Say
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hear from those who have experienced the transformative power of our yoga practices.
              </p>
            </div>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary dark:bg-primary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Begin Your Wellness Journey Today
              </h2>
              <p className="max-w-[900px] text-primary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join our community and discover the perfect yoga practice for your unique needs.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild className="bg-white text-primary hover:bg-white/90">
                <Link href="/signup">
                  Sign Up Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="border-white text-white hover:bg-primary/80">
                <Link href="/courses">View All Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
