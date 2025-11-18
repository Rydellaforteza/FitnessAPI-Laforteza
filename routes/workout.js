const router = require("express").Router();
const auth = require("../auth");
const workoutController = require("../controllers/workoutController");

router.use(auth);

router.post("/addWorkout", workoutController.addWorkout);
router.get("/getMyWorkouts", workoutController.getMyWorkouts);
router.patch("/updateWorkout/:id", workoutController.updateWorkout);
router.delete("/deleteWorkout/:id", workoutController.deleteWorkout);
router.patch("/completeWorkoutStatus/:id", workoutController.completeWorkoutStatus);

module.exports = router;
