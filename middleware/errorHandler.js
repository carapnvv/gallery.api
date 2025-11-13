const { AppErrors, sendAppError } = require('../utils/errors');

const globalErrorHandler = (error, req, res, next) => {
  console.error('Ошибка:', error.message);

  if (error.statusCode) {
    return res.status(error.statusCode).json({
      success: false,
      error: {
        code: error.statusCode,
        message: error.message
      }
    });
  }

  sendAppError(
    res,
    AppErrors.SERVER_ERROR,
    'Внутренняя ошибка сервера'
  );
};

module.exports = globalErrorHandler;