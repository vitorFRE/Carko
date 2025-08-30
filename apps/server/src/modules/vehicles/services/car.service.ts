import { eq, and, desc } from "drizzle-orm";
import { db } from "../../../core/database";
import { car } from "../../../core/database/schemas/car";
import type { CreateCarInput, UpdateCarInput } from "../types/car";

export class CarService {
  async create(userId: string, data: CreateCarInput) {
    const [newCar] = await db
      .insert(car)
      .values({
        ...data,
        userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return newCar;
  }

  async findById(id: string, userId: string) {
    const [foundCar] = await db
      .select()
      .from(car)
      .where(and(eq(car.id, id), eq(car.userId, userId)))
      .limit(1);

    return foundCar;
  }

  async findAll(userId: string) {
    return await db
      .select()
      .from(car)
      .where(eq(car.userId, userId))
      .orderBy(desc(car.createdAt));
  }

  async update(id: string, userId: string, data: UpdateCarInput) {
    const [updatedCar] = await db
      .update(car)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(and(eq(car.id, id), eq(car.userId, userId)))
      .returning();

    return updatedCar;
  }

  async delete(id: string, userId: string) {
    const [deletedCar] = await db
      .delete(car)
      .where(and(eq(car.id, id), eq(car.userId, userId)))
      .returning();

    return deletedCar;
  }
}

export const carService = new CarService();
