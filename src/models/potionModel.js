const mongoose = require('mongoose');

const { Schema } = mongoose;


const potionSchema = new Schema({
    name: String,
    description: String,
    ingredients: [String],
    price: Number,
    type: String,
});


module.exports = mongoose.model('Potion', potionSchema);