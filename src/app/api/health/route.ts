import { NextResponse } from 'next/server';
import { isLiveblocksConfigured } from '@/lib/liveblocks/server';

export async function GET() {
  const cloudinaryConfigured = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET &&
      !process.env.CLOUDINARY_CLOUD_NAME.includes('your-')
  );

  return NextResponse.json({
    ok: true,
    services: {
      database: Boolean(process.env.MONGODB_URI),
      auth: Boolean(process.env.AUTH_SECRET),
      liveblocks: isLiveblocksConfigured(),
      cloudinary: cloudinaryConfigured,
    },
  });
}
