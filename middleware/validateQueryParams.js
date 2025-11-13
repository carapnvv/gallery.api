const { AppErrors, sendAppError } = require('../utils/errors');

const validateGalleryParameters = (req, res, next) => {
    const queryParams = req.query;
    const validationErrors = [];

    const numericParameters = ['page', 'itemsPerPage', 'startYear', 'endYear', 'minCost', 'maxCost'];
    numericParameters.forEach(param => {
        if (queryParams[param] && (!Number.isInteger(Number(queryParams[param])) || Number(queryParams[param]) < 0)) {
            if (param === 'page') {
                validationErrors.push('Параметр page должен быть числом');
            } else {
                validationErrors.push(`Параметр '${param}' должен быть положительным целым числом`);
            }
        }
    });

    if (queryParams.highlighted && !['true', 'false'].includes(queryParams.highlighted)) {
        validationErrors.push("Параметр 'highlighted' должен быть 'true' или 'false'");
    }

    const allowedSortFields = ['title', 'artist', 'year', 'price', 'createdAt'];
    if (queryParams.orderBy && !allowedSortFields.includes(queryParams.orderBy)) {
        validationErrors.push(`Поле для сортировки '${queryParams.orderBy}' не поддерживается`);
    }

    if (queryParams.orderDirection && !['asc', 'desc'].includes(queryParams.orderDirection.toLowerCase())) {
        validationErrors.push("Направление сортировки должно быть 'asc' или 'desc'");
    }

    if (queryParams.startYear && queryParams.endYear && Number(queryParams.startYear) > Number(queryParams.endYear)) {
        validationErrors.push("Начальный год не может превышать конечный");
    }

    if (queryParams.minCost && queryParams.maxCost && Number(queryParams.minCost) > Number(queryParams.maxCost)) {
        validationErrors.push("Минимальная стоимость не может превышать максимальную");
    }

    if (validationErrors.length > 0) {
        return sendAppError(
            res, 
            AppErrors.VALIDATION_ERROR,
            validationErrors.join('; ')
        );
    }

    next();
};

module.exports = validateGalleryParameters;