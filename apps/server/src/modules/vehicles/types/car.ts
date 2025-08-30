export type Car = {
  id: string;
  userId: string;
  make: string;
  model: string;
  year: number;
  color: string;
  price?: number;
  mileage?: number;
  fuelType?: string;
  transmission?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateCarInput = Omit<Car, "id" | "createdAt" | "updatedAt" | "userId">;
export type UpdateCarInput = Partial<CreateCarInput>;
