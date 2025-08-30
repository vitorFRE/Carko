import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { user } from "./auth";

export const car = sqliteTable("car", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  make: text("make").notNull(), // Marca
  model: text("model").notNull(), // Modelo
  year: integer("year").notNull(), // Ano
  color: text("color").notNull(), // Cor
  price: real("price"), // Preço
  mileage: integer("mileage"), // Quilometragem
  fuelType: text("fuel_type"), // Tipo de combustível
  transmission: text("transmission"), // Transmissão
  description: text("description"), // Descrição
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
