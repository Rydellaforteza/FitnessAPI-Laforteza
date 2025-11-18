const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


const workoutRoutes = require("./routes/workout");
const userRoutes = require("./routes/user");


app.use("/workouts", workoutRoutes);
app.use("/users", userRoutes);

mongoose.connect("mongodb+srv://admin:admin1234@rydelanndb.4ukmbcc.mongodb.net/b581-FitnessApp?retryWrites=true&w=majority&appName=RydelAnnDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err.message));

if(require.main === module){
  app.listen(process.env.PORT || 4000, () => {
      console.log(`API is now online on port ${ process.env.PORT || 4000 }`)
  });
}

module.exports = {app,mongoose};
