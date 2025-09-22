const mongoose = require('../connection');

const productschema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    price: { type: String, required: true },
});

module.exports = mongoose.model('Product', productschema);