# UploadThing + Next.js 15 Example

A modern file upload example using [UploadThing](https://uploadthing.com) with Next.js 15, featuring drag-and-drop and button upload styles for images and PDFs.

## 🚀 Features

- **Dual Upload Styles**: Choose between drag-and-drop or button-based uploads
- **Multiple File Types**: Support for images (up to 4MB) and PDFs (up to 16MB)
- **Beautiful UI**: Built with Shadcn/UI components and Tailwind CSS
- **Real-time File List**: View all uploaded files with direct links
- **Type Safety**: Full TypeScript support with UploadThing's type-safe API

## 📚 How This Implementation Works

This example demonstrates a clean integration of UploadThing with Next.js 15 App Router. Here's what makes it special:

### 1. **Server-Side Setup** (`/app/api/uploadthing/`)
- **`core.ts`**: Defines the file router with upload endpoints for different file types
  - `imageUploader`: Handles image uploads up to 4MB
  - `pdfUploader`: Handles PDF uploads up to 16MB
  - Each endpoint includes middleware for auth and upload completion handlers
- **`route.ts`**: Creates the Next.js route handlers (GET/POST) for the UploadThing API

### 2. **Client-Side Integration** 
- **`/lib/uploadthing.ts`**: Generates type-safe upload components using the file router types
- **`/components/upload-example.tsx`**: The main UI component featuring:
  - Tab-based interface to switch between upload styles
  - Real-time file list with upload status
  - Beautiful animations and hover effects
  - Responsive grid layout for desktop and mobile

### 3. **Key Implementation Details**
- **Type Safety**: The `OurFileRouter` type ensures full type safety across client and server
- **Error Handling**: Graceful error messages for upload failures
- **State Management**: React state tracks uploaded files and displays them instantly
- **UI/UX**: Clean, modern interface with loading states and visual feedback

## 🎯 Getting Started

### Prerequisites

1. Create an account at [UploadThing](https://uploadthing.com)
2. Get your API token from the [UploadThing Dashboard](https://uploadthing.com/dashboard)

### Setup

1. Clone the repository and install dependencies:

```bash
pnpm install
```

2. Copy the environment variables file and add your UploadThing token:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and replace `YOUR_UPLOADTHING_TOKEN_HERE` with your actual token:
```env
UPLOADTHING_TOKEN=your_actual_token_here
```

3. Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
template-upload-thing/
├── app/
│   ├── api/uploadthing/
│   │   ├── core.ts          # File router configuration
│   │   └── route.ts         # Next.js API route handlers
│   ├── page.tsx             # Home page
│   └── layout.tsx           # Root layout
├── components/
│   ├── upload-example.tsx   # Main upload component
│   └── ui/                  # Shadcn UI components
├── lib/
│   ├── uploadthing.ts       # Client configuration
│   └── utils.ts             # Utility functions
└── .env.example             # Environment variables template
```

## 🔧 Customization

### Adding New File Types

To add support for new file types, update the file router in `/app/api/uploadthing/core.ts`:

```typescript
export const ourFileRouter = {
  // Add a new uploader
  videoUploader: f({ video: { maxFileSize: "64MB" } })
    .middleware(async ({ req }) => {
      // Add your auth logic
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Handle completion
    }),
}
```

### Styling

The UI uses Tailwind CSS and Shadcn/UI components. Customize the appearance by:
- Modifying Tailwind classes in components
- Updating the theme in `tailwind.config.js`
- Customizing Shadcn components in `/components/ui/`

## 🌟 More Examples

Looking for more UploadThing examples? Check out the official examples repository:

👉 **[UploadThing Examples Collection](https://github.com/pingdotgg/uploadthing/tree/main/examples)**

The repository includes examples for:
- Next.js Pages Router
- React with Vite
- SolidStart
- Nuxt
- Express.js backend
- And many more!

## 📖 Learn More

- [UploadThing Documentation](https://docs.uploadthing.com) - Complete guide to UploadThing
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Shadcn/UI](https://ui.shadcn.com) - Beautiful component library

## 🚢 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📝 License

This example is open source and available under the MIT License.
