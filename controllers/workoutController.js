const Workout = require("../models/Workout");


exports.addWorkout = function (req, res) {
  const workoutData = {
    userId: req.user.userId,
    name: req.body.name,
    duration: req.body.duration,
    status: "pending",
    dateAdded: new Date()
  };

  Workout.create(workoutData)
    .then(function (newWorkout) {
      res.status(201).json(newWorkout);
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.getMyWorkouts = function (req, res) {

  Workout.find({ userId: req.user.userId })
    .then(function (workouts) {
      res.status(200).json({ workouts: workouts });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.updateWorkout = function (req, res) {
  const id = req.params.id;

  Workout.findOneAndUpdate(
    { _id: id, userId: req.user.userId },
    req.body,
    { new: true }
  )
    .then(function (updated) {
      if (!updated)
        return res.status(404).json({ message: "Workout not found" });

      res.status(200).json({
        message: "workout updated successfully",
        updatedWorkout: updated
      });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.deleteWorkout = function (req, res) {
  const id = req.params.id;

  Workout.findOneAndDelete({ _id: id, userId: req.user.userId })
    .then(function (deleted) {
      if (!deleted)
        return res.status(404).json({ message: "Workout not found" });

      res.status(200).json({ message: "workout deleted successfully" });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.completeWorkoutStatus = function (req, res) {
  const id = req.params.id;

  Workout.findOneAndUpdate(
    { _id: id, userId: req.user.userId },
    { status: "completed" },
    { new: true }
  )
    .then(function (updated) {
      if (!updated)
        return res.status(404).json({ message: "Workout not found" });

      res.status(200).json({
        message: "workout status updated successfully",
        updatedWorkout: updated
      });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};
