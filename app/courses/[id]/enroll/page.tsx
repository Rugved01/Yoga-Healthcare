"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CreditCard, Check, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/components/ui/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"

import { useAuth } from "@/contexts/auth-context"
import { getCourseById } from "@/lib/course-service"
import { createEnrollment } from "@/lib/enrollment-service"
import { Timestamp } from "firebase/firestore"

export default function EnrollPage({ params }: { params: { id: string } }) {
  const courseId = params.id
  const [course, setCourse] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [enrollmentComplete, setEnrollmentComplete] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "credit-card",
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    agreeTerms: false,
  })

  // Fetch course data
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseData = await getCourseById(courseId)

        if (courseData) {
          setCourse(courseData)
        } else {
          // Fallback to mock data if course not found
          setCourse({
            id: courseId,
            title: "Gentle Flow for Beginners",
            description: "A perfect introduction to yoga with slow, mindful movements and proper alignment guidance.",
            level: "Beginner",
            duration: "60 min",
            instructor: {
              name: "Anjali Desai",
              id: "instructor1",
            },
            rating: 4.9,
            students: 1245,
            image: "https://images.unsplash.com/photo-1599447292461-69e1a4743b98?q=80&w=2000&auto=format&fit=crop",
            category: "Beginner",
            price: 2999,
            sessions: 12,
          })
        }
      } catch (error) {
        console.error("Error fetching course:", error)
        setError("Failed to load course details. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [courseId])

  // Pre-fill form with user data if available
  useEffect(() => {
    if (user) {
      const nameParts = user.displayName ? user.displayName.split(" ") : ["", ""]

      setFormData((prev) => ({
        ...prev,
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
        email: user.email || "",
      }))
    }
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleRadioChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: value,
    }))
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      agreeTerms: checked,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError("Please fill in all required fields")
      return
    }

    if (formData.paymentMethod === "credit-card") {
      if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
        setError("Please fill in all payment details")
        return
      }
    }

    if (!formData.agreeTerms) {
      setError("You must agree to the terms and conditions")
      return
    }

    setIsSubmitting(true)

    try {
      // Create enrollment in Firebase
      if (user) {
        await createEnrollment({
          userId: user.uid,
          courseId: courseId,
          status: "active",
          enrollmentDate: Timestamp.now(),
          paymentStatus: "paid",
          paymentMethod: formData.paymentMethod,
          amount: course.price,
          userDetails: {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
          },
        })
      } else {
        // For non-authenticated users, redirect to login
        toast({
          title: "Authentication Required",
          description: "Please log in to complete your enrollment",
        })
        router.push(`/login?redirect=/courses/${courseId}/enroll`)
        return
      }

      // Success
      setEnrollmentComplete(true)
      toast({
        title: "Enrollment Successful!",
        description: `You have successfully enrolled in ${course?.title}`,
      })
    } catch (err: any) {
      console.error(err)
      setError(err.message || "An error occurred during enrollment. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
          <p className="text-sm text-muted-foreground">Loading course details...</p>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-teal-700 dark:text-teal-300 mb-4">Course not found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">The course you're looking for doesn't exist.</p>
          <Button asChild className="bg-teal-600 hover:bg-teal-700">
            <Link href="/courses">Browse Courses</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (enrollmentComplete) {
    return (
      <div className="container max-w-4xl py-12">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300">
            <Check className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300">Enrollment Successful!</h1>
            <p className="text-gray-500 dark:text-gray-400">
              Thank you for enrolling in {course.title}. Your journey to wellness begins now!
            </p>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              We've sent a confirmation email to {formData.email} with all the details of your enrollment. Your first
              class starts soon!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-teal-600 hover:bg-teal-700">
              <Link href="/dashboard/courses">Go to My Courses</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/courses">Browse More Courses</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-6xl py-8">
      <div className="flex flex-col gap-2 mb-8">
        <Link
          href={`/courses/${courseId}`}
          className="flex items-center text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Course
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Course Summary */}
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Card>
              <CardHeader className="p-0">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-teal-700 dark:text-teal-300 mb-2">{course.title}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{course.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Instructor:</span>
                    <span className="font-medium">{course.instructor.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Level:</span>
                    <span className="font-medium">{course.level}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Duration:</span>
                    <span className="font-medium">{course.duration} per session</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Sessions:</span>
                    <span className="font-medium">{course.sessions} sessions</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Price:</span>
                    <span className="text-teal-700 dark:text-teal-300">₹{course.price.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Enrollment Form */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-teal-700 dark:text-teal-300">Complete Your Enrollment</CardTitle>
              <CardDescription>Please fill in your details to enroll in {course.title}</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Personal Information</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">
                        First Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">
                        Last Name <span className="text-red-500">*</span>
                      </Label>
                      <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" value={formData.address} onChange={handleChange} />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" name="city" placeholder="Mumbai" value={formData.city} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        placeholder="Maharashtra"
                        value={formData.state}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">PIN Code</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        placeholder="400001"
                        value={formData.zipCode}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Payment Information</h3>

                  <RadioGroup value={formData.paymentMethod} onValueChange={handleRadioChange}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="credit-card" id="credit-card" />
                      <Label htmlFor="credit-card" className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" /> Credit Card
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi">UPI</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="netbanking" id="netbanking" />
                      <Label htmlFor="netbanking">Net Banking</Label>
                    </div>
                  </RadioGroup>

                  {formData.paymentMethod === "credit-card" && (
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">
                          Card Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cardName">
                          Name on Card <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="cardName"
                          name="cardName"
                          placeholder="Rahul Sharma"
                          value={formData.cardName}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiryDate">
                            Expiry Date <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="expiryDate"
                            name="expiryDate"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">
                            CVV <span className="text-red-500">*</span>
                          </Label>
                          <Input id="cvv" name="cvv" placeholder="123" value={formData.cvv} onChange={handleChange} />
                        </div>
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === "upi" && (
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="upiId">
                          UPI ID <span className="text-red-500">*</span>
                        </Label>
                        <Input id="upiId" name="upiId" placeholder="name@upi" onChange={handleChange} />
                      </div>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="agreeTerms" checked={formData.agreeTerms} onCheckedChange={handleCheckboxChange} />
                    <Label htmlFor="agreeTerms" className="text-sm">
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                      >
                        terms and conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                      >
                        privacy policy
                      </Link>
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                      Processing...
                    </>
                  ) : (
                    <>Complete Enrollment - ₹{course.price.toLocaleString("en-IN")}</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
