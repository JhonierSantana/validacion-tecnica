# Market — módulo de publicación de productos

Prueba técnica del Marketplace: registrar un producto (foto, nombre, precio, categoría), guardarlo en base de datos, mostrarlo en un catálogo y buscarlo por nombre o categoría.

## Cómo ejecutarlo

Requisitos: Node 24 o superior (probado con Node 26) y pnpm. No se necesita instalar base de datos.

```bash
pnpm install
pnpm setup:all     # solo la primera vez: dependencias, base SQLite, categorías y productos de ejemplo
pnpm dev           # API en http://localhost:3000 y web en http://localhost:5173
```

Los dos servidores deben estar encendidos: si la API está apagada, la web avisa "El servidor no responde".

`pnpm check` corre tipos, lint y pruebas de ambos proyectos. Los productos de ejemplo usan fotos de Wikimedia Commons ([créditos](backend/prisma/demo/CREDITS.md)).

## Tecnologías y por qué

| Capa | Elección | Motivo |
|---|---|---|
| Web | React 19, TypeScript, Vite, MUI 9, Redux Toolkit, React Router 8 | Estándar, tipado y con componentes accesibles listos |
| Formulario | react-hook-form + yup | Validación antes de subir la foto |
| API | Node, Express 5, TypeScript, Zod | El mismo lenguaje en todo el proyecto y poco código repetido |
| Datos | SQLite + Prisma 7 | Cero instalación; el esquema pasa a PostgreSQL con cambios acotados |
| Fotos | Multer + disco local | Suficiente para la prueba; detrás de una interfaz para cambiar a S3 |

Prisma se fija en la versión 7: la 8 aún está en *release candidate*.

## Organización

### Backend: por componentes y en capas

```
backend/src/
  modules/
    products/     routes → controller → service → repository (+ schemas)
    categories/   igual
  shared/         db, errores, almacenamiento, utilidades
  config/         variables de entorno validadas
```

Es la estructura más recomendada para APIs en Node/Express: la guía [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices) propone como primeras dos prácticas **separar por componentes de negocio** y **dividir cada componente en capas** (web, lógica y datos). NestJS sigue la misma idea con sus módulos.

- Cada dominio nuevo (pedidos, vendedores) es una carpeta nueva; no se toca lo existente.
- Solo el *controller* conoce HTTP, solo el *repository* conoce Prisma.
- Cambiar de base de datos o de almacenamiento afecta una sola capa.

### Frontend: por funcionalidad

```
frontend/src/
  app/        store, providers, rutas
  features/   products/ y categories/ (components, hooks, model, services, store)
  pages/      envoltorios de cada ruta
  shared/     API, utilidades y componentes reutilizables
  styles/     tema
```

Flujo: componente → hook → *thunk* → *service* → API. Los filtros viven en la URL (`/?q=cafe&categoria=1`), así la búsqueda se puede compartir y no se pasan props en cadena.

## Cómo se guarda la información

```
Category (id, name, slug)
   1 ─── N
Product  (id, name, searchName, price, imageUrl, categoryId, createdAt, updatedAt)
```

- `price` es un entero en pesos colombianos: sin errores de decimales.
- `searchName` es el nombre sin tildes y en minúscula, para que "cafe" encuentre "Café".
- La foto se guarda como archivo y la base solo guarda su ruta.

## API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado del servicio |
| GET | `/api/categories` | Categorías |
| GET | `/api/products?search=&categoryId=&page=&limit=` | `{ items, total, page, limit }` |
| GET | `/api/products/:id` | Un producto |
| POST | `/api/products` | `multipart/form-data`: `image`, `name`, `price`, `categoryId` |

`search` busca en el nombre del producto y en el de la categoría. Los errores responden `{ message, details? }` con estado 400, 404, 413 o 500.

Validaciones: nombre de 3 a 80 caracteres, precio entero positivo, foto JPG/PNG/WEBP de máximo 5 MB (se revisa el contenido del archivo, no solo la extensión).

## Cómo comprobarlo

1. Toque "Publicar producto" (ventana emergente, también en `/publicar`): aparece de primero en el catálogo.
2. Recargue la página: sigue ahí (quedó en la base de datos).
3. Busque por nombre (sin tildes también) o toque una categoría.
4. `cd backend && pnpm test` repite estas comprobaciones contra una base de prueba aparte.

## Cómo crecería dentro del Marketplace

| Paso | Cambio |
|---|---|
| Vendedores y sesión | Módulo `auth` y `sellers`; `Product.sellerId`; permisos para publicar |
| Editar, pausar, eliminar | `PATCH` / `DELETE` y un campo `status` |
| Varias fotos | Tabla `ProductImage`, miniaturas y WebP al subir |
| Fotos en la nube | Otra implementación de `FileStorage` (S3 + CDN) |
| Más volumen | PostgreSQL con búsqueda de texto completo |
| Ventas | Módulos `inventory`, `cart`, `orders` y pagos (PSE, tarjetas) |
| Operación | Límite de peticiones, logs estructurados, CI y contenedores |

Hoy no hay autenticación ni límite de peticiones: cualquiera puede publicar. Es lo primero a resolver antes de salir a producción.

## Propuesta de trabajo y qué se necesita

Trabajo por entregas cortas y demostrables: (1) catálogo y publicación (esta prueba), (2) vendedores y sesión, (3) pedidos y pagos.

Para seguir haría falta: definir quién puede publicar, el listado real de categorías, dónde se desplegará (nube y presupuesto), la pasarela de pagos prevista y la identidad de marca.
