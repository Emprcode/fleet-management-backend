import { prisma } from "../lib/prisma.ts"
import type { CreateFleetInput } from "../types/car.types.ts"

export const getAllfleet = async () => {
    return prisma.car.findMany({
        orderBy: { createdAt: "desc" },
        include: { rentals: true },
    })
}

export const createFleet = async (data: CreateFleetInput) => {
    return prisma.car.create({
        data
    })
}

export const updateFleet = (id: string, data: CreateFleetInput) => {
    return prisma.car.update({ where: { id }, data });
};

export const deleteFleet = (id: string) => {
    return prisma.car.delete({ where: { id }, select: { id: true } });
};
