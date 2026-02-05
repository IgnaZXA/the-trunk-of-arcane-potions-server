const potionModel = require('../models/potionModel');
const potionService = require('../services/potionService');


const getAllPotions = async (req, res) => {
    try {
        const allPotions = await potionService.getAllPotions();

        if (allPotions.length === 0) {
            return res.status(404).send({ message: "There are no potions in DB." });
        }

        res.send({ status: 'OK', data: allPotions });

        return allPotions;
    } catch (error) {
        res.status(error?.status || 500)
            .send({
                status: "FAILED",
                message: "Error requesting all potions",
                data: { error: error?.message || error }
            });
    }
}

const getPotionByName = async (req, res) => {
    try {
        const { name } = req.params;

        if (!name) {
            return res
                .status(400)
                .send({ message: 'Name of the potion is required!' });
        } else {
            const poti = await potionService.getPotionByName(name);
            res
                .status(200)
                .send({ status: 'OK', data: { poti } });
            return poti;
        }
    } catch (error) {
        return res
            .status(500)
            .send({ message: `Server Errro happen: ` });
    }
}

const createPotion = async (req, res) => {

    const newPoti = req.body;
    const createdPoti = await potionService.createPotion(newPoti);
    return res
        .status(201)
        .send({ status: 'OK', data: createdPoti });
}

module.exports = {
    getAllPotions,
    getPotionByName,
    createPotion,
}