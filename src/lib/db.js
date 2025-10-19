// src/lib/db.js
//
// This file sets up and exports a singleton Prisma client. The client is
// created lazily and attached to the global scope in development so
// Next.js hot-reloading doesn't create a new connection on every request.
// See https://www.prisma.io/docs/guides/database/troubleshooting-orm/help-articles/nextjs-prisma-client-dev-practices
// for more details.

import { PrismaClient } from '@prisma/client';

// Use a global variable to persist the Prisma client across module reloads
// in development. In production the global will be undefined so a new
// client will be created.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ log: ['error', 'warn'] });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;