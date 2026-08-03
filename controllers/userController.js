const { client } = require("../config/cassandra");
const cassandra = require("cassandra-driver");

const userService = require("../services/userService");

const asyncHandler = require("../middleware/asyncHandler");

const createUser = asyncHandler(

    async (req, res) => {

        const { name, email, age } = req.body;

        const userId = await userService.createUser(
            name,
            email,
            age
        );

        res.status(201).json({

            success: true,

            message: "User Created",

            userId

        });

        if (existingUser.rowLength > 0) {

            const error = new Error("Email already exists");
            error.statusCode = 400;

            throw error;

        }

    }
);

const getUser = async (req, res) => {

    try {

        const { userId } = req.params;

        const users = await userService.getUser(userId);

        if (users.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.json(users[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteUser = async (req, res) => {

    try {

        const { userId } = req.params;

        await userService.deleteUser(userId);

        res.json({
            message: "User Deleted"
        });

    } catch (error) {

        if (error.message === "User not found") {

            return res.status(404).json({
                message: error.message
            });

        }

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    createUser,

    getUser,

    deleteUser

};