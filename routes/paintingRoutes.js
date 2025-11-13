const express = require('express');
const router = express.Router();

const {
    fetchArtCollection,
    fetchArtworkDetails,
    fetchByCategory,
    fetchHighlightedCollection,
    getGalleryInformation
} = require('../controllers/paintingController');

const validateQueryParameters = require('../middleware/validateQueryParams');

router.get('/gallery/info', getGalleryInformation);
router.get('/highlighted', fetchHighlightedCollection);
router.get('/category/:category', fetchByCategory);
router.get('/collection', validateQueryParameters, fetchArtCollection);
router.get('/:id', fetchArtworkDetails);

router.get('/', validateQueryParameters, fetchArtCollection);

module.exports = router;


