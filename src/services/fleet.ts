import { prisma } from "../lib/prisma.ts"
import type { CreateFleetInput } from "../types/car.types.ts"

export const getAllfleet = async () => {
    return prisma.car.findMany({
        orderBy: {
            createdAt: "desc"
        }
    })
}

export const createFleet = async (data: CreateFleetInput) => {
    return prisma.car.create({
        data
    })
}