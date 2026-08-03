const express = require("express");

const router = express.Router();
const userValidation = require("../middleware/userValidation");

const {

    createUser,

    getUser,

    deleteUser

} = require("../controllers/userController");

router.post("/",userValidation,createUser);

router.get("/:userId",getUser);

router.delete("/:userId",deleteUser);

module.exports = router;