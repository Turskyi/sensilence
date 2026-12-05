This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Karaoke / Instrumental Audio Files

Karaoke and instrumental audio files are stored in the project's static `public/audio/karaoke/` directory so they are served efficiently via CDN with full HTTP Range (audio seeking) support.

### How to Add New Karaoke Files

1. **Add the Audio File**:
   Copy your `.mp3` karaoke or instrumental track into the `public/audio/karaoke/` directory:
   ```bash
   cp /path/to/your-song-instrumental.mp3 public/audio/karaoke/
   ```

2. **Update the Seed File (`prisma/seed.mjs`)**:
   Open [`prisma/seed.mjs`](file:///Users/dmytro/development/web/nextjs/sensilence/prisma/seed.mjs) and locate the song entry in the `albums` array. Pass the relative path `/audio/karaoke/your-song-instrumental.mp3` as the 4th element in the song tuple:
   ```javascript
   // Format: [title, originalAudioUrl, coverUrl, karaokeAudioUrl]
   ["Song Title", "https://...", "https://...", "/audio/karaoke/your-song-instrumental.mp3"]
   ```

3. **Re-seed the Database**:
   Run the seed script to update database records with the new karaoke URL:
   ```bash
   node prisma/seed.mjs
   ```

4. **Commit & Push**:
   Commit the new `.mp3` file and updated seed file to Git:
   ```bash
   git add public/audio/karaoke/ prisma/seed.mjs
   git commit -m "Add karaoke version for Song Title"
   git push
   ```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
