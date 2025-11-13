const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');
const paintingRoutes = require('./routes/paintingRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Базовые middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Маршруты API галереи - ИЗМЕНИЛИ ПУТЬ
app.use('/api/paintings', paintingRoutes);

// Проверка работоспособности - ОБНОВИЛИ СТРУКТУРУ
app.get('/health', (req, res) => {
    res.json({ 
        success: true,
        message: 'Сервер работает нормально',
        timestamp: new Date().toISOString()
    });
});

// Обработчики ошибок
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Сервер художественной галереи запущен на порту ${PORT}`);
    console.log(`Доступно по адресу: http://localhost:${PORT}/api/paintings`);
});

