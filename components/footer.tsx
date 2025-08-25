import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary dark:text-primary">YogaShanti</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Discover balance, peace, and wellness through our authentic yoga practices rooted in ancient Indian
              traditions.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4 text-primary dark:text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4 text-primary dark:text-primary">Courses</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/courses?category=beginner"
                  className="text-muted-foreground hover:text-primary dark:hover:text-primary"
                >
                  Beginner Yoga
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=advanced"
                  className="text-muted-foreground hover:text-primary dark:hover:text-primary"
                >
                  Advanced Yoga
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=therapy"
                  className="text-muted-foreground hover:text-primary dark:hover:text-primary"
                >
                  Therapeutic Yoga
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=meditation"
                  className="text-muted-foreground hover:text-primary dark:hover:text-primary"
                >
                  Meditation
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-primary dark:hover:text-primary">
                  View All Courses
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4 text-primary dark:text-primary">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">42 Serenity Lane, Rishikesh, Uttarakhand 249201</li>
              <li className="text-muted-foreground">contact@yogashanti.in</li>
              <li className="text-muted-foreground">+91 98765 43210</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} YogaShanti. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
