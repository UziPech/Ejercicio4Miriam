"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../app");
describe('API REST Integration Tests', () => {
    let app;
    beforeAll(() => {
        app = (0, app_1.createApp)();
    });
    describe('POST /api/matrix/diagonal', () => {
        test('debería crear matriz diagonal correctamente', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/diagonal')
                .send({ size: 3 })
                .expect(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.size).toBe(3);
            expect(response.body.data.matrix).toEqual([
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ]);
        });
        test('debería rechazar tamaño inválido', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/diagonal')
                .send({ size: -1 })
                .expect(500);
            expect(response.body.success).toBe(false);
        });
        test('debería requerir el campo size', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/diagonal')
                .send({})
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('size');
        });
    });
    describe('POST /api/matrix/analyze', () => {
        test('debería analizar matriz correctamente', async () => {
            const matrix = [[1, 0], [0, 1]];
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/analyze')
                .send({ matrix })
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.size).toBe(2);
            expect(response.body.data.statistics).toBeDefined();
        });
        test('debería rechazar matriz inválida', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/analyze')
                .send({ matrix: "invalid" })
                .expect(400);
            expect(response.body.success).toBe(false);
        });
    });
    describe('POST /api/matrix/batch', () => {
        test('debería crear múltiples matrices', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/batch')
                .send({ sizes: [2, 3] })
                .expect(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveLength(2);
            expect(response.body.data[0].size).toBe(2);
            expect(response.body.data[1].size).toBe(3);
        });
        test('debería requerir array de tamaños', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/batch')
                .send({})
                .expect(400);
            expect(response.body.success).toBe(false);
        });
    });
    describe('POST /api/matrix/compare', () => {
        test('debería comparar dos matrices', async () => {
            const matrix1 = [[1, 0], [0, 1]];
            const matrix2 = [[1, 0], [0, 1]];
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/compare')
                .send({ matrix1, matrix2 })
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.areEqual).toBe(true);
            expect(response.body.data.similarity).toBe(100);
        });
    });
    describe('GET /api/matrix/suggested-sizes', () => {
        test('debería retornar tamaños sugeridos', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/matrix/suggested-sizes')
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.sizes).toBeInstanceOf(Array);
            expect(response.body.data.sizes.length).toBeGreaterThan(0);
        });
    });
    describe('GET /api/matrix/validate/:size', () => {
        test('debería validar tamaño correcto', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/matrix/validate/5')
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.isValid).toBe(true);
        });
        test('debería rechazar tamaño incorrecto', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/matrix/validate/-1')
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.data.isValid).toBe(false);
        });
    });
    describe('GET /api/matrix/health', () => {
        test('debería retornar estado de salud', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/matrix/health')
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.service).toBe('MatrixService');
            expect(response.body.data.status).toBe('healthy');
        });
    });
    describe('GET /api/info', () => {
        test('debería retornar información de la API', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/info')
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toContain('Matrix');
            expect(response.body.data.endpoints).toBeDefined();
        });
    });
    describe('GET /health', () => {
        test('debería retornar estado general del servidor', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/health')
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.status).toBe('healthy');
            expect(response.body.data.uptime).toBeDefined();
        });
    });
    describe('Manejo de errores', () => {
        test('debería retornar 404 para ruta inexistente', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/nonexistent')
                .expect(404);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('no encontrada');
        });
        test('debería manejar JSON inválido', async () => {
            const response = await (0, supertest_1.default)(app)
                .post('/api/matrix/diagonal')
                .set('Content-Type', 'application/json')
                .send('{"invalid": json}')
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('JSON');
        });
    });
    describe('CORS y Headers', () => {
        test('debería incluir headers CORS', async () => {
            const response = await (0, supertest_1.default)(app)
                .get('/api/info')
                .expect(200);
            expect(response.headers['access-control-allow-origin']).toBeDefined();
        });
        test('debería manejar OPTIONS preflight', async () => {
            await (0, supertest_1.default)(app)
                .options('/api/matrix/diagonal')
                .expect(204);
        });
    });
});
//# sourceMappingURL=api.test.js.map