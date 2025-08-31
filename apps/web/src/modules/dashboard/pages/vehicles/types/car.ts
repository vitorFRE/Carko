export type Car = {
  id: string;
  userId: string;
  make: string;
  model: string;
  year: number;
  color: string;
  price: number | null;
  mileage: number | null;
  fuelType: string | null;
  transmission: string | null;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateCarInput = Omit<Car, "id" | "createdAt" | "updatedAt" | "userId">;
export type UpdateCarInput = Partial<CreateCarInput>;
