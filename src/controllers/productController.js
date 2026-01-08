const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
    try {
        const { search, category, page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' } = req.query;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const limitVal = parseInt(limit);

        // Build Aggregation Pipeline
        const pipeline = [];

        // 1. Search filter (if provided)
        if (search) {
            pipeline.push({
                $match: {
                    $or: [
                        { name: { $regex: search, $options: 'i' } },
                        { description: { $regex: search, $options: 'i' } }
                    ]
                }
            });
        }

        // 2. Category filter (if provided)
        if (category) {
            pipeline.push({
                $match: { category: category }
            });
        }

        // 3. Sorting
        const sortOrder = order === 'desc' ? -1 : 1;
        pipeline.push({
            $sort: { [sortBy]: sortOrder }
        });

        // 4. Facet for Total Count and Paginated Data
        pipeline.push({
            $facet: {
                totalData: [
                    { $skip: skip },
                    { $limit: limitVal }
                ],
                totalCount: [
                    { $count: 'count' }
                ]
            }
        });

        const results = await Product.aggregate(pipeline);

        const products = results[0].totalData;
        const total = results[0].totalCount[0] ? results[0].totalCount[0].count : 0;

        res.status(200).json({
            success: true,
            count: products.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limitVal),
                pageSize: limitVal
            },
            data: products
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Admin)
exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin)
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
