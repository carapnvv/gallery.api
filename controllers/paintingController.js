const artworkCollection = require('../data/paintingsData');
const { AppErrors, sendAppError } = require('../utils/errors');
const { searchArtworks, filterArtworks, sortArtworks, paginateResults } = require('../utils/paintingUtils');

const fetchArtCollection = (req, res) => {
    try {
        const {
            page = 1,
            itemsPerPage = 12,
            searchQuery,
            category,
            creator,
            startYear,
            endYear,
            minCost,
            maxCost,
            highlighted,
            orderBy = 'title',
            orderDirection = 'asc'
        } = req.query;

        let artCollection = [...artworkCollection];
        
        // Поиск по тексту
        if (searchQuery) {
            artCollection = searchArtworks(artCollection, searchQuery.toLowerCase());
        }
        
        // Применение фильтров
        artCollection = filterArtworks(artCollection, {
            category, 
            creator, 
            startYear, 
            endYear, 
            minCost, 
            maxCost, 
            highlighted
        });
        
        // Сортировка результатов
        artCollection = sortArtworks(artCollection, orderBy, orderDirection);
        
        // Пагинация
        const paginatedResults = paginateResults(artCollection, page, itemsPerPage);

        const response = {
            success: true,
            paintings: paginatedResults.data,
            pagination: paginatedResults.pagination,
            filters: Object.keys(req.query).length > 0 ? req.query : null
        };

        res.json(response);

    } catch (error) {
        console.error('Ошибка при загрузке коллекции:', error);
        sendAppError(res, AppErrors.SERVER_ERROR, 'Не удалось загрузить коллекцию произведений');
    }
};

const fetchArtworkDetails = (req, res) => {
    try {
        const artworkIdentifier = Number(req.params.id);
        const artwork = artworkCollection.find(art => art.id === artworkIdentifier);
        
        if (!artwork) {
            return sendAppError(res, AppErrors.NOT_FOUND, `Картина с ID ${artworkIdentifier} не найдена`);
        }

        res.json({
            success: true,
            painting: artwork 
        });

    } catch (error) {
        sendAppError(res, AppErrors.SERVER_ERROR, 'Ошибка при получении деталей произведения');
    }
};

// Получить произведения по категории
const fetchByCategory = (req, res) => {
    try {
        const categoryName = req.params.category.toLowerCase();
        const categoryArtworks = artworkCollection.filter(artwork => 
            artwork.genre.some(g => g.toLowerCase() === categoryName)
        );

        if (categoryArtworks.length === 0) {
            return sendAppError(res, AppErrors.NOT_FOUND, `Произведения в категории '${categoryName}' не найдены`);
        }

        res.json({
            success: true,
            category: categoryName,
            paintings: categoryArtworks 
        });

    } catch (error) {
        sendAppError(res, AppErrors.SERVER_ERROR, 'Ошибка при фильтрации по категории');
    }
};

// Получить выделенную коллекцию
const fetchHighlightedCollection = (req, res) => {
    try {
        const highlightedArtworks = artworkCollection.filter(artwork => artwork.isFeatured);
        
        if (highlightedArtworks.length === 0) {
            return sendAppError(res, AppErrors.NOT_FOUND, 'В коллекции нет выделенных произведений');
        }

        res.json({
            success: true,
            paintings: highlightedArtworks 
        });

    } catch (error) {
        sendAppError(res, AppErrors.SERVER_ERROR, 'Ошибка при получении выделенной коллекции');
    }
};

// Получить информацию о галерее
const getGalleryInformation = (req, res) => {
    try {
        const galleryStats = {
            totalArtists: [...new Set(artworkCollection.map(art => art.artist))].length,
            totalValue: artworkCollection.reduce((sum, art) => sum + art.price, 0),
            oldestArtwork: Math.min(...artworkCollection.map(art => art.year)),
            newestArtwork: Math.max(...artworkCollection.map(art => art.year))
        };

        res.json({ 
            success: true,
            totalPaintings: artworkCollection.length, 
            galleryStats: galleryStats
        });
    } catch (error) {
        sendAppError(res, AppErrors.SERVER_ERROR, 'Ошибка при получении информации о галерее');
    }
};

module.exports = {
    fetchArtCollection,
    fetchArtworkDetails,
    fetchByCategory,
    fetchHighlightedCollection,
    getGalleryInformation
};
