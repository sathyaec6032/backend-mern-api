const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/Users");
const cloudinary = require("../config/cloudinaryConfig");

exports.postUsers = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const pic = req.file;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
      });
    }
    let picUrl = "";
    if (pic) {
      const dataUri = `data:${pic.mimetype};base64,${pic.buffer.toString("base64")}`;
      const uploadResult = await cloudinary.uploader.upload(dataUri, {
        folder: "profile_pics",
      });

      picUrl = uploadResult.secure_url;
    }

    console.log(picUrl)
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      role,
      password: hashedPassword,
      pic: picUrl,
    });
    await user.save();

    res.status(201).json({
      message: "User registered successfully!",
    });
  } catch (error) {
    next(error);
  }
};

exports.signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.SECRET_KEY,
      {
        expiresIn: "1d",
      },
    );

    res.json({
      token,
      message: "Login successful!",
    });
  } catch (error) {}
};

exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json({
    users,
  });
};
