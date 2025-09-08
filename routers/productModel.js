const mongoose = require('../connection');

const productschema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    Discription: { type: String, required: true },
    price: { type: String, required: true },
    category: { type: String, required: true },
    stock: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);