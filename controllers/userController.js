const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


exports.register = function (req, res) {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({ message: "Email & password required" });
  }

  User.findOne({ email: email })
    .then(function (existingUser) {
      if (existingUser) {
        res.status(400).json({ message: "User already exists" });
        return null;
      }

     
      return bcrypt.hash(password, 10);
    })
    .then(function (hashedPassword) {
      if (!hashedPassword) return null; 

      const newUser = new User({
        email: email,
        password: hashedPassword
      });

      return newUser.save();
    })
    .then(function (savedUser) {
      if (!savedUser) return;

      
      res.status(201).json({ message: "Registered Successfully" });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.login = function (req, res) {
  const email = req.body.email;
  const password = req.body.password;
  let foundUser = null;

  User.findOne({ email: email })
    .then(function (user) {
      if (!user) {
        res.status(401).json({ message: "Invalid credentials" });
        return null;
      }

      foundUser = user;
      return bcrypt.compare(password, user.password);
    })
    .then(function (isMatch) {
      if (isMatch === null) return; 

      if (!isMatch) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
      }

      
      const token = jwt.sign(
        { userId: foundUser._id },
        "MY_SECRET_KEY",
        { expiresIn: "1d" }
      );

      
      res.status(200).json({ access: token });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};



exports.getDetails = function (req, res) {
  
  const userId = req.user && req.user.userId;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  User.findById(userId)
    .select("-password")   
    .then(function (user) {
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

     
      res.status(200).json({ user: user });
    })
    .catch(function () {
      res.status(500).json({ message: "Server error" });
    });
};
