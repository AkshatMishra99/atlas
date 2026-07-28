import { randomUUID } from 'node:crypto';

import { PrismaClient } from '@prisma/client';
import { hashPassword } from 'better-auth/crypto';

import {
  getRepositoryRoot,
  loadEnvFiles,
  requireDatabaseUrl,
} from '../../config/env/scripts/load-env.mjs';

loadEnvFiles({ rootDirectory: getRepositoryRoot() });

async function seedAdministrator() {
  requireDatabaseUrl();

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

  const prisma = new PrismaClient();

  try {
    const existingUserCount = await prisma.user.count();

    if (existingUserCount > 0) {
      console.log('Administrator already exists. Skipping seed.');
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
  } finally {
    await prisma.$disconnect();
  }
}

await seedAdministrator();
