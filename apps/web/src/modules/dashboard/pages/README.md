# Estrutura de Páginas

Esta pasta contém todas as páginas do site organizadas de forma escalável e profissional.

## 📁 Estrutura

```
pages/
├── home/                    # Página inicial
│   ├── components/          # Componentes específicos da home
│   ├── sections/            # Seções da página (hero, features, etc.)
│   └── index.tsx            # Página principal que importa as seções
├── dashboard/               # Dashboard do usuário
│   └── index.tsx            # Página do dashboard
├── pricing/                 # Página de preços
│   └── index.tsx            # Página de preços
└── index.ts                 # Arquivo de exportação de todas as páginas
```

## 🚀 Como criar uma nova página

### 1. Criar a estrutura da pasta
```bash
mkdir -p apps/web/src/pages/nova-pagina
```

### 2. Criar o arquivo principal
```tsx
// apps/web/src/pages/nova-pagina/index.tsx
export default function NovaPagina() {
  return (
    <div className="min-h-screen">
      {/* Conteúdo da página */}
    </div>
  );
}
```

### 3. Exportar no arquivo de índice
```tsx
// apps/web/src/pages/index.ts
export { default as NovaPagina } from "./nova-pagina";
```

### 4. Usar na rota
```tsx
// apps/web/src/routes/nova-pagina.tsx
import { createFileRoute } from "@tanstack/react-router";
import { NovaPagina } from "@/pages";

export const Route = createFileRoute("/nova-pagina")({
  component: NovaPagina,
});
```

## 🔄 Reutilização de componentes

- **Seções**: Podem ser reutilizadas entre páginas (ex: PricingSection na home e na página de preços)
- **Componentes**: Componentes específicos ficam na pasta da página
- **UI**: Componentes base ficam em `components/ui/`
- **Layout**: Header, Footer, Sidebar ficam em `components/layout/`

## 📱 Responsividade

Todas as páginas devem ser responsivas e seguir o padrão de design estabelecido:
- Usar classes Tailwind CSS
- Suportar modo escuro/claro
- Ser mobile-first
- Usar componentes UI consistentes

## 🎨 Padrões de Design

- **Cores**: Usar as variáveis CSS definidas no tema
- **Tipografia**: Seguir a hierarquia estabelecida
- **Espaçamento**: Usar o sistema de espaçamento consistente
- **Animações**: Transições suaves e hover effects
