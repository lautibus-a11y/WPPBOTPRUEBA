import { prisma } from "../prisma.js";
export const upsertUser = async (waId, pushName) => {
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
