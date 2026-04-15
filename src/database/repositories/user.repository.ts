import { prisma } from "../prisma.js";

export const upsertUser = async (waId: string, pushName?: string): Promise<void> => {
  await prisma.user.upsert({
    where: { waId },
    update: {
      pushName: pushName ?? undefined,
      lastSeenAt: new Date(),
    },
    create: {
      waId,
      pushName,
    },
  });
};

export const clearUsersMemory = async (): Promise<void> => {
  await prisma.user.deleteMany({});
};
