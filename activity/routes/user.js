const router = require("express").Router();
const auth = require("../auth");
const userController = require("../controllers/userController");

const { register, login, getDetails } =
  require("../controllers/userController");


router.post("/register", userController.register);


router.post("/login", userController.login);


router.get("/details", auth, getDetails); 

module.exports = router;
