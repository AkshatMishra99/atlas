import { randomUUID } from 'node:crypto';

import { PrismaClient } from '@prisma/client';
import { hashPassword } from 'better-auth/crypto';

import {
  getRepositoryRoot,
  loadEnvFiles,
  requireDatabaseUrl,
} from '../../config/env/scripts/load-env.mjs';

loadEnvFiles({ rootDirectory: getRepositoryRoot() });

async function seedAdministrator(prisma) {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() ?? 'Administrator';

  if (!email || !password) {
    console.error(
      [
        'ADMIN_EMAIL and ADMIN_PASSWORD must be set to seed the administrator.',
        '',
        'Example:',
        '  pnpm env:validate',
        '  pnpm --filter @atlas/database db:seed-admin',
      ].join('\n'),
    );
    process.exit(1);
  }

  const existingUserCount = await prisma.user.count();

  if (existingUserCount > 0) {
    console.log('Administrator already exists. Skipping user seed.');
    return;
  }

  const userId = randomUUID();
  const accountId = randomUUID();
  const hashedPassword = await hashPassword(password);

  await prisma.user.create({
    data: {
      id: userId,
      name,
      email,
      emailVerified: true,
      accounts: {
        create: {
          id: accountId,
          accountId: email,
          providerId: 'credential',
          password: hashedPassword,
        },
      },
    },
  });

  console.log(`Seeded administrator account for ${email}.`);
}

/**
 * Seeds the single portfolio Profile required by the admin Profile module.
 * Idempotent — skips when any Profile row already exists.
 */
async function seedProfile(prisma) {
  const existingProfileCount = await prisma.profile.count();

  if (existingProfileCount > 0) {
    console.log('Profile already exists. Skipping profile seed.');
    return;
  }

  await prisma.profile.create({
    data: {
      name: 'Akshat Mishra',
      title: 'Senior Software Engineer',
      heroHeadline: 'Senior Software Engineer',
      subtitle: 'Full-stack engineer building scalable platforms',
      valueProposition:
        'Full-stack engineer building scalable SaaS platforms, secure government systems, and polished product experiences with React, TypeScript, and AWS.',
      summary:
        'Over 7+ years, I have delivered enterprise SaaS products, a national identity platform for the Government of Belize, and multi-tenant B2B applications for clients across North America. I lead with strong TypeScript foundations, documentation-first practices, and a focus on maintainable, testable code.',
      yearsExperience: 7,
      location: 'Chandigarh, India',
      timezone: 'Asia/Kolkata',
      availability: 'available',
      currentCompany: 'Netsmartz',
      currentRole: 'Senior Software Engineer',
      resumeUrl: '/resume.pdf',
      profileImage: null,
      coverImage: null,
    },
  });

  console.log('Seeded portfolio Profile record.');
}

async function main() {
  requireDatabaseUrl();

  const prisma = new PrismaClient();

  try {
    await seedAdministrator(prisma);
    await seedProfile(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

await main();
