# 🚀 Server - Estrutura Modular e Escalável

Este servidor foi organizado seguindo princípios de arquitetura limpa e modular, facilitando a manutenção e escalabilidade do projeto.

## 📁 Estrutura de Pastas

```
apps/server/
├── 📁 src/
│   ├── 📁 core/                    # 🏗️ Componentes core da aplicação
│   │   ├── 📁 database/           # 🗄️ Camada de banco de dados
│   │   │   ├── 📄 index.ts        # Conexão com banco
│   │   │   ├── 📄 connection.ts   # Export da conexão
│   │   │   ├── 📁 schemas/        # 📋 Todos os schemas do banco
│   │   │   │   ├── 📄 auth.ts     # Schema de autenticação
│   │   │   │   └── 📄 index.ts    # Export de todos os schemas
│   │   │   └── 📁 migrations/     # 🔄 Migrações do banco
│   │   ├── 📁 middleware/         # 🛡️ Middlewares da aplicação
│   │   │   ├── 📄 trpc.ts         # Configuração tRPC
│   │   │   └── 📄 context.ts      # Contexto da aplicação
│   │   ├── 📁 routes/             # 🛤️ Rotas principais
│   │   │   └── 📄 index.ts        # Router principal da app
│   │   └── 📁 services/           # 🔧 Serviços core
│   │       └── 📄 auth/           # Serviço de autenticação
│   │           └── 📄 index.ts
│   │
│   ├── 📁 modules/                # 📦 Módulos da aplicação
│   │   ├── 📁 auth/              # 🔐 Módulo de autenticação
│   │   │   └── 📁 routes/
│   │   │       └── 📄 index.ts
│   │   │
│   │   ├── 📁 health/            # ❤️ Módulo de health check
│   │   │   └── 📁 routes/
│   │   │       └── 📄 index.ts
│   │   │
│   │   └── 📁 vehicles/          # 🚗 Módulo de veículos (exemplo)
│   │       ├── 📁 routes/        # Rotas tRPC
│   │       │   ├── 📄 car.router.ts
│   │       │   └── 📄 index.ts
│       │       ├── 📁 services/      # Lógica de negócio
│   │       │   └── 📄 car.service.ts
│   │       ├── 📁 schemas/       # Schemas do módulo
│   │       │   ├── 📄 car.ts
│   │       │   └── 📄 index.ts
│   │       ├── 📁 types/         # Tipos TypeScript
│   │       │   └── 📄 car.ts
│   │       ├── 📁 validation/    # Validações Zod
│   │       │   └── 📄 car.ts
│   │       └── 📄 index.ts       # Export do módulo
│   │
│   ├── 📁 shared/                # 🔄 Código compartilhado
│   │   ├── 📁 utils/            # 🛠️ Utilitários
│   │   ├── 📁 types/            # 📝 Tipos globais
│   │   ├── 📁 constants/        # 📊 Constantes
│   │   └── 📁 validation/       # ✅ Validações compartilhadas
│   │
│   ├── 📁 config/               # ⚙️ Configurações
│   │   ├── 📄 database.ts       # Config DB
│   │   └── 📄 environment.ts    # Variáveis ambiente
│   │
│   └── 📄 index.ts              # 🚀 Ponto de entrada da aplicação
│
├── 📄 drizzle.config.ts         # Configuração Drizzle
├── 📄 package.json
├── 📄 tsconfig.json
└── 📄 README.md
```

## 🎯 Benefícios da Nova Estrutura

1. **📁 Modular:** Cada funcionalidade em seu módulo
2. **🔒 Type Safe:** Tipos compartilhados entre camadas
3. **🧪 Testável:** Fácil testar serviços isoladamente
4. **📈 Escalável:** Adicionar novos módulos é simples
5. **🔧 Manutenível:** Código organizado e fácil de entender
6. **🚀 Performático:** Imports otimizados

## 🚀 Como Usar

### 1. Criar um Carro:

```typescript
// No frontend/client
const createCar = await trpc.vehicles.car.create.mutate({
  make: "Toyota",
  model: "Corolla",
  year: 2020,
  color: "Preto",
  price: 85000,
  mileage: 45000,
  fuelType: "flex",
  transmission: "automatico",
  description: "Excelente estado de conservação",
});
```

### 2. Listar Carros do Usuário:

```typescript
const cars = await trpc.vehicles.car.findAll.query();
```

### 3. Buscar Carro por ID:

```typescript
const car = await trpc.vehicles.car.findById.query({ id: "car-id" });
```

### 4. Atualizar Carro:

```typescript
const updatedCar = await trpc.vehicles.car.update.mutate({
  id: "car-id",
  data: { price: 90000, mileage: 50000 },
});
```

### 5. Deletar Carro:

```typescript
const deletedCar = await trpc.vehicles.car.delete.mutate({ id: "car-id" });
```

## 📋 Scripts Disponíveis

```bash
# Gerar nova migração para o schema de carros
npm run db:generate

# Aplicar migrações
npm run db:migrate

# Verificar migrações no banco local
npm run db:studio

# Testar endpoints
curl http://localhost:3000/trpc/health.healthCheck
curl http://localhost:3000/trpc/vehicles.car.findAll
```

## 🛠️ Como Criar um Novo Módulo

Para criar um novo módulo (exemplo: `products`), siga estes passos:

### 1. Criar Estrutura:

```bash
mkdir -p src/modules/products/{routes,services,schemas,types,validation}
```

### 2. Criar Schema:

```typescript
// src/modules/products/schemas/product.ts
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { user } from "../../../core/database/schemas/auth";

export const product = sqliteTable("product", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  name: text("name").notNull(),
  price: real("price").notNull(),
  // ... outros campos
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
```

### 3. Criar Tipos:

```typescript
// src/modules/products/types/product.ts
export type Product = {
  id: string;
  userId: string;
  name: string;
  price: number;
  // ... outros campos
  createdAt: Date;
  updatedAt: Date;
};
```

### 4. Criar Serviço:

```typescript
// src/modules/products/services/product.service.ts
import { eq, and, desc } from "drizzle-orm";
import { db } from "../../../core/database";
import { product } from "../schemas/product";
import type { CreateProductInput, UpdateProductInput } from "../types/product";

export class ProductService {
  async create(userId: string, data: CreateProductInput) {
    const [newProduct] = await db
      .insert(product)
      .values({
        ...data,
        userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
    return newProduct;
  }

  async findAll(userId: string) {
    return await db
      .select()
      .from(product)
      .where(eq(product.userId, userId))
      .orderBy(desc(product.createdAt));
  }

  // ... outros métodos
}
```

### 5. Criar Rotas:

```typescript
// src/modules/products/routes/product.router.ts
import { z } from "zod";
import { router, protectedProcedure } from "../../../core/middleware/trpc";
import { productService } from "../services/product.service";
import { createProductSchema, updateProductSchema } from "../validation/product";

export const productRouter = router({
  create: protectedProcedure
    .input(createProductSchema)
    .mutation(async ({ input, ctx }) => {
      return await productService.create(ctx.session.user.id, input);
    }),

  findAll: protectedProcedure.query(async ({ ctx }) => {
    return await productService.findAll(ctx.session.user.id);
  }),

  // ... outras rotas
});
```

### 6. Registrar no Router Principal:

```typescript
// src/core/routes/index.ts
import { router } from "../middleware/trpc";
import { authRouter } from "../../modules/auth/routes";
import { healthRouter } from "../../modules/health/routes";
import { vehiclesRouter } from "../../modules/vehicles/routes";
import { productsRouter } from "../../modules/products/routes"; // Novo

export const appRouter = router({
  auth: authRouter,
  health: healthRouter,
  vehicles: vehiclesRouter,
  products: productsRouter, // Novo
});
```

## 🔍 Testando os Endpoints

### Health Check:

```bash
curl http://localhost:3000/trpc/health.healthCheck
```

### Auth Status:

```bash
curl http://localhost:3000/trpc/auth.status
```

### Listar Carros:

```bash
curl http://localhost:3000/trpc/vehicles.car.findAll
```

## 📊 Status dos Módulos

- ✅ **Auth:** Sistema de autenticação completo
- ✅ **Health:** Health checks funcionais
- ✅ **Vehicles:** CRUD completo de carros
- 🚧 **Products:** Pronto para implementação
- 🚧 **Orders:** Pronto para implementação

## 🎉 Conclusão

Esta estrutura organizacional garante que seu projeto seja:

- **Manutenível:** Código fácil de entender e modificar
- **Escalável:** Novos módulos podem ser adicionados facilmente
- **Testável:** Cada módulo pode ser testado isoladamente
- **Type Safe:** Tipos compartilhados entre frontend e backend
- **Performático:** Imports otimizados e carregamento lazy

A arquitetura modular permite que diferentes desenvolvedores trabalhem em módulos distintos sem conflitos, facilitando o desenvolvimento em equipe e a manutenção do código.
