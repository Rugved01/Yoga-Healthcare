# YogaShanti Course Website

## Local Development Setup

### Prerequisites
- Node.js (v16 or later)
- npm or yarn
- VS Code

### Setup Instructions

1. **Clone the repository**
   \`\`\`
   git clone <repository-url>
   cd yoga-course-website
   \`\`\`

2. **Install dependencies**
   \`\`\`
   npm install
   # or
   yarn install
   \`\`\`

3. **Environment Variables**
   The project uses Firebase for authentication and data storage. A `.env.local` file has been created with demo Firebase configuration. For production, you should replace these with your actual Firebase project details.

4. **Start the development server**
   \`\`\`
   npm run dev
   # or
   yarn dev
   \`\`\`

5. **Open in browser**
   The site will be available at [http://localhost:3000](http://localhost:3000)

### Demo Accounts

For testing purposes, the following demo accounts are available:

- **Admin User**
  - Email: admin@yogashanti.com
  - Password: admin123

- **Regular User**
  - Email: user@yogashanti.com
  - Password: user123

These accounts will be automatically created in Firebase when you first run the application.

### Project Structure

- `/app` - Next.js app router pages and layouts
- `/components` - Reusable UI components
- `/contexts` - React context providers
- `/lib` - Utility functions and services
- `/public` - Static assets

### Firebase Setup

If you want to use your own Firebase project:

1. Create a new project in the [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Enable Firestore Database
4. Update the `.env.local` file with your project's configuration

### Deployment

This project is configured for deployment on Vercel. To deploy:

1. Push your code to a GitHub repository
2. Import the project in Vercel
3. Set the environment variables in the Vercel project settings
