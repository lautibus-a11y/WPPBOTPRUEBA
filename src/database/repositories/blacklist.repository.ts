import { prisma } from "../prisma.js";

export const listBlacklist = async () => prisma.blacklist.findMany({ orderBy: { createdAt: "desc" } });

export const isBlacklisted = async (waId: string): Promise<boolean> => {
  const result = await prisma.blacklist.findUnique({ where: { waId } });
  return Boolean(result);
};

export const addToBlacklist = async (waId: string, reason?: string) =>
  prisma.blacklist.upsert({
    where: { waId },
    update: { reason: reason ?? undefined },
    create: { waId, reason },
  });

export const removeFromBlacklist = async (waId: string) =>
  prisma.blacklist.deleteMany({
    where: { waId },
  });
