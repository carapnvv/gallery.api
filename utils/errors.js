const AppErrors = {
  NOT_FOUND: { code: 404, msg: 'Ресурс не найден', type: 'NOT_FOUND' },
  VALIDATION_ERROR: { code: 400, msg: 'Ошибка валидации', type: 'VALIDATION_ERROR' },
  SERVER_ERROR: { code: 500, msg: 'Ошибка сервера', type: 'SERVER_ERROR' },
  BAD_REQUEST: { code: 400, msg: 'Неверный запрос', type: 'BAD_REQUEST' }
};

const createAppError = (errorType, customMsg = null) => ({
  success: false,
  error: {
    code: errorType.code,
    message: customMsg || errorType.msg,
    type: errorType.type 
  }
});

const sendAppError = (res, errorType, customMsg = null) => {
  res.status(errorType.code).json(createAppError(errorType, customMsg));
};

module.exports = {
  AppErrors,
  createAppError,
  sendAppError
};