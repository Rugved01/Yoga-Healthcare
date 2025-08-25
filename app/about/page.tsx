import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-sage-50 to-white dark:from-sage-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary dark:text-primary">
                  About Our Yoga Healthcare Center
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Discover our journey, mission, and the passionate team behind our holistic approach to wellness
                  through yoga.
                </p>
              </div>
            </div>
            <img
              alt="Our yoga studio"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              height="550"
              src="https://images.unsplash.com/photo-1588286840104-8957b019727f?q=80&w=2000&auto=format&fit=crop"
              width="800"
            />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Our Story
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The journey of our Yoga Healthcare Center began in 2010 with a simple vision.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-12 mt-12">
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary dark:text-primary">How We Started</h3>
              <p className="text-muted-foreground mb-4">
                Founded by Anjali Desai, a certified yoga instructor with a background in physical therapy, our center
                began as a small studio dedicated to making yoga accessible to everyone, regardless of age, fitness
                level, or health condition.
              </p>
              <p className="text-muted-foreground">
                What started as a passion project quickly grew into a comprehensive wellness center as we witnessed the
                transformative effects of yoga on our students' physical and mental health. Over the years, we've
                expanded our offerings to include a wide range of yoga styles, meditation practices, and therapeutic
                programs.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary dark:text-primary">Our Philosophy</h3>
              <p className="text-muted-foreground mb-4">
                At the core of our practice is the belief that yoga is more than just physical exercise—it's a holistic
                approach to wellness that integrates mind, body, and spirit. We believe that yoga should be accessible
                to everyone and that each person's practice should be tailored to their unique needs and goals.
              </p>
              <p className="text-muted-foreground">
                We combine ancient yoga traditions with modern healthcare practices, creating a unique approach that
                addresses both physical ailments and mental well-being. Our evidence-based programs are designed to
                complement conventional medical treatments and promote overall health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-sage-50 dark:bg-sage-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Our Mission & Values
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The principles that guide our practice and community.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary dark:text-primary">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower individuals to achieve optimal physical, mental, and emotional well-being through the
                practice of yoga and mindfulness, creating a supportive community where everyone can discover their path
                to wellness.
              </p>
              <div className="pt-4">
                <img
                  alt="Yoga class in session"
                  className="rounded-xl object-cover w-full h-64"
                  src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop"
                />
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary dark:text-primary">Our Core Values</h3>
              <div className="space-y-4">
                <div className="bg-white dark:bg-sage-950/40 p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-primary dark:text-primary">Inclusivity</h4>
                  <p className="text-muted-foreground">
                    We welcome practitioners of all backgrounds, abilities, and experience levels.
                  </p>
                </div>
                <div className="bg-white dark:bg-sage-950/40 p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-primary dark:text-primary">Integrity</h4>
                  <p className="text-muted-foreground">
                    We maintain the highest standards of professionalism and ethical conduct in all our practices.
                  </p>
                </div>
                <div className="bg-white dark:bg-sage-950/40 p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-primary dark:text-primary">Compassion</h4>
                  <p className="text-muted-foreground">
                    We approach each individual with kindness, understanding, and respect for their unique journey.
                  </p>
                </div>
                <div className="bg-white dark:bg-sage-950/40 p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-primary dark:text-primary">Education</h4>
                  <p className="text-muted-foreground">
                    We are committed to continuous learning and sharing knowledge with our community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Meet Our Team
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our experienced instructors bring diverse backgrounds and specialties to provide you with the best
                guidance on your wellness journey.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: "Anjali Desai",
                role: "Founder & Lead Instructor",
                bio: "With over 15 years of experience in yoga and a background in physical therapy, Anjali founded our center with the vision of making yoga accessible to everyone.",
                specialties: ["Hatha Yoga", "Therapeutic Yoga", "Meditation"],
                image: "https://images.unsplash.com/photo-1594616838951-c155f8d978a0?q=80&w=1974&auto=format&fit=crop",
              },
              {
                name: "Dr. Arjun Mehta",
                role: "Therapeutic Yoga Specialist",
                bio: "Dr. Mehta combines his medical expertise with yoga practice to create specialized programs for individuals with chronic pain and mobility issues.",
                specialties: ["Back Pain Relief", "Joint Health", "Rehabilitation"],
                image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1974&auto=format&fit=crop",
              },
              {
                name: "Deepika Sharma",
                role: "Meditation & Mindfulness Coach",
                bio: "Deepika has studied meditation practices around the world and specializes in helping students develop present-moment awareness and mental clarity.",
                specialties: ["Mindfulness", "Stress Reduction", "Breathwork"],
                image: "https://images.unsplash.com/photo-1512291313931-d4291048e7b6?q=80&w=1974&auto=format&fit=crop",
              },
              {
                name: "Karan Malhotra",
                role: "Advanced Yoga Instructor",
                bio: "Karan's dynamic teaching style challenges students to push their boundaries while maintaining proper alignment and mindfulness.",
                specialties: ["Vinyasa Flow", "Power Yoga", "Inversions"],
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1970&auto=format&fit=crop",
              },
              {
                name: "Priya Patel",
                role: "Beginner Yoga Specialist",
                bio: "Priya is passionate about creating a welcoming environment for newcomers to yoga, focusing on building confidence and proper foundations.",
                specialties: ["Gentle Flow", "Proper Alignment", "Yoga Basics"],
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1820&auto=format&fit=crop",
              },
              {
                name: "Neha Gupta",
                role: "Prenatal & Postnatal Yoga Instructor",
                bio: "As a certified prenatal yoga instructor and doula, Neha guides expectant and new mothers through safe and nurturing yoga practices.",
                specialties: ["Prenatal Yoga", "Postnatal Recovery", "Mom & Baby Yoga"],
                image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=1970&auto=format&fit=crop",
              },
            ].map((instructor, index) => (
              <Card key={index} className="overflow-hidden border-sage-100 dark:border-sage-800">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={instructor.image || "/placeholder.svg"}
                    alt={instructor.name}
                    className="h-full w-full object-cover transition-all hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary dark:text-primary">{instructor.name}</h3>
                      <p className="text-sm text-primary/80 dark:text-primary/80">{instructor.role}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{instructor.bio}</p>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Specialties:</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {instructor.specialties.map((specialty, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center rounded-full border border-sage-200 px-2.5 py-0.5 text-xs font-semibold text-primary dark:border-sage-800 dark:text-primary"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-sage-50 dark:bg-sage-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Our Facilities
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Designed to create a peaceful and nurturing environment for your practice.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="Main yoga studio"
                  className="w-full h-64 object-cover transition-all hover:scale-105"
                  src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop"
                />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-primary">Main Studio</h3>
              <p className="text-muted-foreground">
                Our spacious main studio features natural lighting, bamboo flooring, and state-of-the-art sound system
                for an immersive practice experience.
              </p>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="Meditation room"
                  className="w-full h-64 object-cover transition-all hover:scale-105"
                  src="https://images.unsplash.com/photo-1536623975707-c4b3b2af565d?q=80&w=2070&auto=format&fit=crop"
                />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-primary">Meditation Room</h3>
              <p className="text-muted-foreground">
                A serene space dedicated to mindfulness and meditation practices, with comfortable cushions and minimal
                distractions.
              </p>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="Therapeutic yoga room"
                  className="w-full h-64 object-cover transition-all hover:scale-105"
                  src="https://images.unsplash.com/photo-1600618528240-fb9fc964b853?q=80&w=2070&auto=format&fit=crop"
                />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-primary">Therapeutic Room</h3>
              <p className="text-muted-foreground">
                Equipped with props and specialized equipment for therapeutic yoga sessions and private consultations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                What Our Community Says
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hear from those who have experienced the transformative power of our yoga practices.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {[
              {
                quote:
                  "Finding this yoga center was a turning point in my recovery from back surgery. The therapeutic yoga classes have given me back my mobility and confidence.",
                name: "Rajesh Malhotra",
                role: "Member since 2018",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg",
              },
              {
                quote:
                  "As someone who was intimidated by yoga, I can't express how welcoming and supportive this community has been. The beginner classes were perfect for building my confidence.",
                name: "Kavita Sharma",
                role: "Member since 2021",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg",
              },
              {
                quote:
                  "The meditation workshops have transformed how I handle stress at work. I'm more focused, patient, and present both professionally and with my family.",
                name: "Vikram Tiwari",
                role: "Member since 2019",
                avatar: "https://randomuser.me/api/portraits/men/62.jpg",
              },
              {
                quote:
                  "The prenatal yoga classes were essential during my pregnancy. Not only did they help with physical discomfort, but they also prepared me mentally for childbirth.",
                name: "Sonia Lal",
                role: "Member since 2022",
                avatar: "https://randomuser.me/api/portraits/women/68.jpg",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-6 border rounded-xl border-sage-100 dark:border-sage-800"
              >
                <div className="flex-1">
                  <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                </div>
                <Separator className="bg-sage-100 dark:bg-sage-800" />
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-sage-100 text-primary">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-primary dark:text-primary">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary dark:bg-primary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Join Our Yoga Community Today
              </h2>
              <p className="max-w-[900px] text-primary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Experience the transformative power of yoga in a supportive and nurturing environment.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild className="bg-white text-primary hover:bg-white/90">
                <Link href="/signup">
                  Sign Up Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="border-white text-white hover:bg-primary/80">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
