import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { connectDB } from '@/lib/db/mongodb';
import { User } from '@/lib/db/models/User';
import { assignCollaboratorColor } from '@/lib/utils';

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid registration data' },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = parsed.data.email.toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const partnerColor = assignCollaboratorColor(normalizedEmail);

    const user = await User.create({
      name: parsed.data.name,
      email: normalizedEmail,
      passwordHash,
      partnerColor,
    });

    return NextResponse.json(
      {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          partnerColor: user.partnerColor,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register error:', error);
    const rawMsg = error instanceof Error ? error.message : '';
    const errName = error instanceof Error ? error.name : '';

    if (rawMsg.includes('MONGODB_URI')) {
      return NextResponse.json({ error: rawMsg }, { status: 503 });
    }

    const isDbConnectionError =
      rawMsg.includes('ENOTFOUND') ||
      rawMsg.includes('ECONNREFUSED') ||
      rawMsg.includes('authentication failed') ||
      rawMsg.includes('querySrv') ||
      errName === 'MongooseServerSelectionError' ||
      errName === 'MongoServerError';

    if (isDbConnectionError) {
      return NextResponse.json(
        {
          error:
            'Database connection failed. Check your MONGODB_URI in .env.local (or run "npm run dev:local" to start with a local MongoDB database).',
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: 'Unable to create account right now. Please try again.' },
      { status: 500 }
    );
  }
}
