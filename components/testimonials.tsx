"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    quote:
      "The therapeutic yoga classes have been transformative for my chronic back pain. After just a few weeks, I noticed significant improvement in my mobility and a reduction in pain.",
    name: "Rajesh Malhotra",
    role: "IT Professional",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "As a busy professional, the mindfulness meditation classes have helped me manage stress and improve my focus. I'm more productive at work and more present with my family.",
    name: "Kavita Sharma",
    role: "Marketing Executive",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "I was hesitant to try yoga as a complete beginner, but the instructors made me feel welcome and supported. The beginner classes were perfect for building my confidence.",
    name: "Vikram Tiwari",
    role: "Engineer",
    avatar: "https://randomuser.me/api/portraits/men/62.jpg",
  },
  {
    quote:
      "The prenatal yoga classes were essential during my pregnancy. They helped me stay active, manage discomfort, and connect with my baby. I highly recommend them to all expectant mothers.",
    name: "Sonia Lal",
    role: "Teacher",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="relative mt-12 overflow-hidden">
      <div className="flex items-center justify-center">
        <Button
          variant="outline"
          size="icon"
          className="absolute left-4 z-10 rounded-full border-sage-200 text-primary hover:bg-sage-50 hover:text-primary/80 dark:border-sage-800 dark:text-primary dark:hover:bg-sage-950/50"
          onClick={prevTestimonial}
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Previous</span>
        </Button>

        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <div className="relative rounded-xl bg-sage-50 p-8 dark:bg-sage-950/30">
            <Quote className="absolute left-4 top-4 h-10 w-10 text-sage-200 dark:text-sage-800" />
            <div className="relative z-10">
              <blockquote className="mb-8 text-lg italic text-gray-700 dark:text-gray-300">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage
                    src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                  />
                  <AvatarFallback className="bg-sage-100 text-primary">
                    {testimonials[currentIndex].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-primary dark:text-primary">{testimonials[currentIndex].name}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 z-10 rounded-full border-sage-200 text-primary hover:bg-sage-50 hover:text-primary/80 dark:border-sage-800 dark:text-primary dark:hover:bg-sage-950/50"
          onClick={nextTestimonial}
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Next</span>
        </Button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full ${
              index === currentIndex ? "bg-primary dark:bg-primary" : "bg-sage-200 dark:bg-sage-800"
            }`}
            onClick={() => setCurrentIndex(index)}
          >
            <span className="sr-only">Testimonial {index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
