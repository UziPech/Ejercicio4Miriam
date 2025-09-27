# Matrix Diagonal Generator - Backend API

## 🔧 Configuración y Desarrollo

### Scripts Disponibles
```bash
npm run build     # Compilar TypeScript a JavaScript
npm start         # Iniciar servidor en producción
npm run dev       # Modo desarrollo con hot reload
npm test          # Ejecutar tests unitarios
npm run test:watch    # Tests en modo watch
npm run test:coverage # Cobertura de tests
npm run lint      # Linter ESLint
npm run format    # Formatear código con Prettier
```

### Estructura del Proyecto
```
src/
├── controllers/        # Controladores REST
│   └── MatrixController.ts
├── services/          # Lógica de negocio
│   └── MatrixService.ts
├── models/           # Modelos de dominio
│   └── Matrix.ts
├── routes/          # Definición de rutas
│   └── matrixRoutes.ts
├── middleware/      # Middlewares personalizados
│   └── errorMiddleware.ts
├── types/          # Tipos TypeScript
│   └── index.ts
├── utils/         # Utilidades
│   └── Logger.ts
├── tests/        # Pruebas
│   ├── Matrix.test.ts
│   ├── MatrixService.test.ts
│   └── api.test.ts
├── app.ts       # Configuración de Express
└── index.ts     # Punto de entrada
```

## 🚀 API Endpoints

### Crear Matriz Diagonal
```http
POST /api/matrix/diagonal
Content-Type: application/json

{
  "size": 5
}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "matrix": [[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],
    "size": 5,
    "diagonalSum": 5,
    "totalElements": 25,
    "metadata": {
      "diagonalElements": 5,
      "nonDiagonalElements": 20,
      "createdAt": "2025-09-27T20:30:00.000Z"
    }
  },
  "message": "Matriz diagonal 5x5 creada exitosamente",
  "timestamp": "2025-09-27T20:30:00.000Z"
}
```

### Analizar Matriz
```http
POST /api/matrix/analyze
Content-Type: application/json

{
  "matrix": [[1,0,0],[0,1,0],[0,0,1]]
}
```

### Otros Endpoints
- `POST /api/matrix/batch` - Crear múltiples matrices
- `POST /api/matrix/compare` - Comparar dos matrices
- `GET /api/matrix/suggested-sizes` - Tamaños sugeridos
- `GET /api/matrix/validate/:size` - Validar tamaño
- `GET /api/matrix/health` - Estado del servicio

## ⚙️ Configuración

### Variables de Entorno (.env)
```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3001
MAX_MATRIX_SIZE=1000
DEFAULT_MATRIX_SIZE=5
LOG_LEVEL=info
```

### Configuración TypeScript
- Strict mode habilitado
- Path mapping configurado
- ES2022 target
- Resolución de módulos optimizada

## 🧪 Testing

### Ejecutar Tests
```bash
# Todos los tests
npm test

# Con coverage
npm run test:coverage

# En modo watch
npm run test:watch
```

### Cobertura de Tests
- ✅ Modelos (Matrix.ts)
- ✅ Servicios (MatrixService.ts) 
- ✅ API REST endpoints
- ✅ Middleware de errores
- ✅ Validaciones

**Total: 54 tests pasando**

## 🏗️ Arquitectura

### Principios Implementados
- **SOLID Principles**
- **Clean Architecture**
- **Dependency Injection**
- **Factory Pattern**
- **Repository Pattern**

### Capas de la Aplicación
1. **Controllers** - Manejo de HTTP requests/responses
2. **Services** - Lógica de negocio
3. **Models** - Entidades de dominio
4. **Utils** - Utilidades compartidas

## 🔒 Seguridad

### Middleware de Seguridad
- **Helmet** - Headers de seguridad
- **CORS** - Control de acceso cruzado
- **Rate Limiting** - Control de frecuencia
- **Input Validation** - Validación de entrada
- **Error Handling** - Manejo seguro de errores

### Validaciones
- Tamaño de matriz (1-1000)
- Formato JSON válido
- Tipos de datos correctos
- Sanitización de entrada

## 📊 Performance

### Optimizaciones
- **Compression** - Compresión gzip
- **Caching** - Headers de cache
- **Memory Management** - Gestión eficiente de memoria
- **Request Validation** - Validación temprana

### Límites
- Tamaño máximo de matriz: 1000x1000
- Timeout de request: 10 segundos
- Límite de payload: 10MB

## 🛠️ Desarrollo

### Hot Reload
```bash
npm run dev
```
Usa `ts-node-dev` para recarga automática en cambios.

### Debugging
- Source maps habilitados
- Logging estructurado
- Error stack traces en desarrollo
- Health checks automáticos

## 📋 Ejemplos de Uso

### Cliente JavaScript
```javascript
const response = await fetch('http://localhost:3000/api/matrix/diagonal', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ size: 3 })
});

const result = await response.json();
console.log(result.data.matrix); // [[1,0,0],[0,1,0],[0,0,1]]
```

### cURL
```bash
# Crear matriz
curl -X POST http://localhost:3000/api/matrix/diagonal \
  -H "Content-Type: application/json" \
  -d '{"size": 4}'

# Estado del servicio
curl http://localhost:3000/api/matrix/health
```

## 🚀 Deployment

### Producción
```bash
# Build
npm run build

# Start
NODE_ENV=production npm start
```

### Docker (Opcional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "start"]
```

---

**Desarrollado con ❤️ por Expert Senior Developer Team**