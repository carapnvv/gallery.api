// Утилиты для обработки коллекции произведений искусства
const artworkUtilities = {
    // Поиск по текстовому запросу
    searchArtworks: (artworks, searchQuery) => {
        if (!searchQuery) return artworks;
        
        const query = searchQuery.toLowerCase();
        return artworks.filter(artwork => 
            artwork.title.toLowerCase().includes(query) ||
            artwork.artist.toLowerCase().includes(query) ||
            artwork.description.toLowerCase().includes(query) ||
            artwork.genre.some(category => category.toLowerCase().includes(query))
        );
    },

    // Применение фильтров к коллекции
    filterArtworks: (artworks, filterOptions) => {
        return artworks.filter(artwork => {
            // Фильтр по создателю
            if (filterOptions.creator && !artwork.artist.toLowerCase().includes(filterOptions.creator.toLowerCase())) {
                return false;
            }
            
            // Фильтр по категории
            if (filterOptions.category && !artwork.genre.some(cat => cat.toLowerCase().includes(filterOptions.category.toLowerCase()))) {
                return false;
            }
            
            // Фильтр по году создания
            if (filterOptions.startYear && artwork.year < Number(filterOptions.startYear)) return false;
            if (filterOptions.endYear && artwork.year > Number(filterOptions.endYear)) return false;
            
            // Фильтр по стоимости
            if (filterOptions.minCost && artwork.price < Number(filterOptions.minCost)) return false;
            if (filterOptions.maxCost && artwork.price > Number(filterOptions.maxCost)) return false;
            
            // Фильтр по статусу highlighted
            if (filterOptions.highlighted !== undefined) {
                const shouldBeHighlighted = filterOptions.highlighted === 'true';
                if (artwork.isFeatured !== shouldBeHighlighted) return false;
            }
            
            return true;
        });
    },

    // Сортировка коллекции
    sortArtworks: (artworks, sortField = 'title', sortDirection = 'asc') => {
        const direction = sortDirection.toLowerCase() === 'desc' ? -1 : 1;
        
        return [...artworks].sort((artA, artB) => {
            let valueA = artA[sortField];
            let valueB = artB[sortField];
            
            if (typeof valueA === 'string') {
                return valueA.localeCompare(valueB) * direction;
            }
            
            return (valueA - valueB) * direction;
        });
    },

    // Пагинация результатов
    paginateResults: (artworks, currentPage = 1, itemsPerPage = 10) => {
        const pageNumber = Math.max(1, Number(currentPage));
        const pageSize = Math.max(1, Number(itemsPerPage));
        const startIndex = (pageNumber - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, artworks.length);
        
        return {
            data: artworks.slice(startIndex, endIndex),
            pagination: {
                currentPage: pageNumber,
                totalPages: Math.ceil(artworks.length / pageSize),
                itemsPerPage: pageSize,
                totalItems: artworks.length,
                hasNextPage: pageNumber < Math.ceil(artworks.length / pageSize),
                hasPreviousPage: pageNumber > 1
            }
        };
    }
};

module.exports = artworkUtilities;
