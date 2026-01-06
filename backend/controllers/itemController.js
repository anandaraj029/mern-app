// controllers/itemController.js
const Item = require('../models/Item');

// Create new item
exports.createItem = async (req, res) => {
    try {
        const { title, description, price, category, inStock } = req.body;

        const item = await Item.create({
            title,
            description,
            price,
            category,
            inStock,
            user: req.user.id
        });

        res.status(201).json({
            message: 'Item created successfully',
            item
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating item', error: error.message });
    }
};

// Get all items
exports.getAllItems = async (req, res) => {
    try {
        const { page = 1, limit = 10, category, inStock } = req.query;

        const query = {};
        if (category) query.category = category;
        if (inStock !== undefined) query.inStock = inStock === 'true';

        const items = await Item.find(query)
            .populate('user', 'name email')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Item.countDocuments(query);

        res.json({
            items,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            totalItems: count
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
};

// Get item by ID
exports.getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id).populate('user', 'name email');

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json({ item });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching item', error: error.message });
    }
};

// Update item
exports.updateItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check if user owns the item
        if (item.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this item' });
        }

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({ message: 'Item updated successfully', item: updatedItem });
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error: error.message });
    }
};

// Delete item
exports.deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check if user owns the item
        if (item.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this item' });
        }

        await Item.findByIdAndDelete(req.params.id);
        res.json({ message: 'Item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting item', error: error.message });
    }
};

// Get items by user
exports.getItemsByUser = async (req, res) => {
    try {
        const items = await Item.find({ user: req.params.userId })
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        res.json({ count: items.length, items });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user items', error: error.message });
    }
};

// Search items
exports.searchItems = async (req, res) => {
    try {
        const items = await Item.find(
            { $text: { $search: req.params.query } },
            { score: { $meta: 'textScore' } }
        )
            .populate('user', 'name email')
            .sort({ score: { $meta: 'textScore' } });

        res.json({ count: items.length, items });
    } catch (error) {
        res.status(500).json({ message: 'Error searching items', error: error.message });
    }
};