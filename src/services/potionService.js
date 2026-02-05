const Potion = require('../models/potionModel');

async function getAllPotions() {
    try {
        const potions = await Potion.find();
        return potions;
    } catch (error) {
        throw error;
    }
}

async function getPotionByName(potionName) {
    try {
        const potions = await Potion.findOne({ name: potionName });
        return potions;
    } catch (error) {
        throw error;
    }
}


async function createPotion(potion) {
    try {
        let newPotion = new Potion(potion);
        const createdPotion = await newPotion.save();
        return createdPotion;
    } catch (error) {
        console.error()
    }
}

module.exports = {
    getAllPotions,
    getPotionByName,
    createPotion,
};