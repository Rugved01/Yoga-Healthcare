"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"

export default function PersonalizedRecommendationsPage() {
  const [step, setStep] = useState(1)
  const [progress, setProgress] = useState(20)
  const [showResults, setShowResults] = useState(false)

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1)
      setProgress((step + 1) * 20)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
      setProgress((step - 1) * 20)
    }
  }

  const recommendedCourses = [
    {
      title: "Therapeutic Yoga for Back Pain",
      description: "Specialized sequences designed to alleviate back pain and improve spinal health.",
      match: "98% match",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop",
    },
    {
      title: "Mindfulness Meditation",
      description: "Develop present-moment awareness and mental clarity through guided meditation practices.",
      match: "92% match",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2000&auto=format&fit=crop",
    },
    {
      title: "Gentle Flow for Beginners",
      description: "A perfect introduction to yoga with slow, mindful movements and proper alignment guidance.",
      match: "87% match",
      image: "https://images.unsplash.com/photo-1599447292461-69e1a4743b98?q=80&w=2000&auto=format&fit=crop",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="w-full py-12 bg-gradient-to-b from-sage-50 to-white dark:from-sage-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8">
            <Link
              href="/courses"
              className="flex items-center text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Link>
          </div>
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary dark:text-primary">
                Personalized Course Recommendations
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Answer a few questions about your goals and preferences, and our AI will suggest the perfect courses for
                you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="container px-4 md:px-6 py-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Question {step} of 5</span>
            <span>{progress}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Questionnaire */}
      {!showResults ? (
        <section className="flex-1 w-full py-12 bg-white dark:bg-background">
          <div className="container px-4 md:px-6">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-teal-700 dark:text-teal-300">
                  {step === 1 && "What are your primary wellness goals?"}
                  {step === 2 && "What is your current experience level with yoga?"}
                  {step === 3 && "Do you have any physical limitations or health concerns?"}
                  {step === 4 && "How much time can you dedicate to practice each week?"}
                  {step === 5 && "What type of yoga practices interest you most?"}
                </CardTitle>
                <CardDescription>
                  {step === 1 && "Select all that apply to you"}
                  {step === 2 && "Choose the option that best describes your experience"}
                  {step === 3 && "This helps us recommend appropriate courses"}
                  {step === 4 && "Be realistic about your schedule"}
                  {step === 5 && "Select all that interest you"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-1" />
                      <Label htmlFor="goal-1">Reduce stress and anxiety</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-2" />
                      <Label htmlFor="goal-2">Improve flexibility</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-3" />
                      <Label htmlFor="goal-3">Build strength</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-4" />
                      <Label htmlFor="goal-4">Manage chronic pain</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-5" />
                      <Label htmlFor="goal-5">Enhance mindfulness</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-6" />
                      <Label htmlFor="goal-6">Improve sleep quality</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="goal-7" />
                      <Label htmlFor="goal-7">Weight management</Label>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <RadioGroup defaultValue="beginner">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="never" id="exp-1" />
                      <Label htmlFor="exp-1">Never practiced yoga before</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="beginner" id="exp-2" />
                      <Label htmlFor="exp-2">Beginner (less than 6 months of practice)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="intermediate" id="exp-3" />
                      <Label htmlFor="exp-3">Intermediate (6 months to 2 years)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="advanced" id="exp-4" />
                      <Label htmlFor="exp-4">Advanced (2+ years of regular practice)</Label>
                    </div>
                  </RadioGroup>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-1" />
                      <Label htmlFor="health-1">Back pain or injury</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-2" />
                      <Label htmlFor="health-2">Joint issues (knees, hips, etc.)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-3" />
                      <Label htmlFor="health-3">High blood pressure</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-4" />
                      <Label htmlFor="health-4">Pregnancy or postpartum</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-5" />
                      <Label htmlFor="health-5">Limited mobility</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-6" />
                      <Label htmlFor="health-6">Anxiety or depression</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="health-7" />
                      <Label htmlFor="health-7">None of the above</Label>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <Label>Hours per week</Label>
                      <Slider defaultValue={[3]} max={10} step={1} />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>1 hour</span>
                        <span>5 hours</span>
                        <span>10+ hours</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <Label>Preferred session length</Label>
                      <RadioGroup defaultValue="30-45">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="15-30" id="time-1" />
                          <Label htmlFor="time-1">15-30 minutes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="30-45" id="time-2" />
                          <Label htmlFor="time-2">30-45 minutes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="45-60" id="time-3" />
                          <Label htmlFor="time-3">45-60 minutes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="60+" id="time-4" />
                          <Label htmlFor="time-4">60+ minutes</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-1" />
                      <Label htmlFor="type-1">Hatha Yoga (gentle, basic)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-2" />
                      <Label htmlFor="type-2">Vinyasa Flow (dynamic, flowing)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-3" />
                      <Label htmlFor="type-3">Yin Yoga (passive, meditative)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-4" />
                      <Label htmlFor="type-4">Restorative Yoga (relaxing, healing)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-5" />
                      <Label htmlFor="type-5">Meditation & Mindfulness</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-6" />
                      <Label htmlFor="type-6">Therapeutic Yoga (for specific conditions)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="type-7" />
                      <Label htmlFor="type-7">Power Yoga (challenging, fitness-focused)</Label>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                  Back
                </Button>
                <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleNext}>
                  {step === 5 ? "Get Recommendations" : "Next"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>
      ) : (
        <section className="flex-1 w-full py-12 bg-white dark:bg-background">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center p-2 bg-teal-100 rounded-full text-teal-600 dark:bg-teal-900 dark:text-teal-300 mb-4">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-300">
                  Your Personalized Recommendations
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Based on your goals, experience, and preferences, we've selected these courses just for you.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedCourses.map((course, index) => (
                  <Card key={index} className="flex flex-col h-full border-teal-100 dark:border-teal-800">
                    <CardHeader className="p-0">
                      <div className="relative">
                        <img
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2 bg-teal-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                          {course.match}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow p-6">
                      <CardTitle className="text-xl mb-2 text-teal-700 dark:text-teal-300">{course.title}</CardTitle>
                      <CardDescription className="mb-4">{course.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="pt-0 pb-6 px-6">
                      <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                        <Link href={`/courses/${index + 1}`}>
                          View Course <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              <div className="text-center pt-8">
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Not seeing what you're looking for? Explore all our courses or retake the quiz.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" asChild>
                    <Link href="/courses">Browse All Courses</Link>
                  </Button>
                  <Button
                    className="bg-teal-600 hover:bg-teal-700"
                    onClick={() => {
                      setStep(1)
                      setProgress(20)
                      setShowResults(false)
                    }}
                  >
                    Retake Quiz
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
