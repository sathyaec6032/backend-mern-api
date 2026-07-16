const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    role: {
      type: String,
      enum: {
        values: ["employer", "admin", "employee"],
        message:
          "Role should be 'employer', 'admin', and 'employee' only allowed",
      },
      default: "employer",
    },
    pic: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
