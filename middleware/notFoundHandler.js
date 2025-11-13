const { AppErrors, sendAppError } = require('../utils/errors');

const handleMissingRoutes = (req, res) => {
  sendAppError(
    res,
    AppErrors.NOT_FOUND,
    `Маршрут '${req.method} ${req.originalUrl}' не найден`
  );
};

module.exports = handleMissingRoutes;