const Job = require("../models/Jobs");
const User = require("../models/Users");
const fs = require("fs");
const transporter = require("../middleware/nodeConfig");
const path = require("path");

exports.postJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    const employees = await User.find({ role: "employer" });
    const templatePath = path.join(__dirname, "Email.html");
    let emailTemplate = fs.readFileSync(templatePath, "utf-8");
    emailTemplate = emailTemplate
      .replace("{{jobTitle}}", job.title)
      .replace("{{company}}", job.company)
      .replace("{{location}}", job.location)
      .replace("{{salary}}", job.salary)
      .replace("{{createdAt}}", new Date(job.createdAt).toLocaleDateString());

    for (let employee of employees) {
      const mailOptions = {
        from: process.env.MAIL,
        to: employee.email,
        subject: "New job opportunity posted!",
        html: emailTemplate,
      };
      await transporter.sendMail(mailOptions);
    }
    res.status(201).json(job);
  } catch (error) {
    console.log(error)
    res.status(400).json({
      error: error.message,
    });
  }
};

exports.getAllJobs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.location) {
      filter.location = req.query.location;
    }
    const sortBy = req.query.sort || "-createdAt";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;
    const skip = (page - 1) * limit;
    const jobs = await Job.find(filter).sort(sortBy).skip(skip).limit(limit);
    const totalJobs = await Job.countDocuments();
    res.json({
      success: true,
      total: totalJobs,
      page,
      limit,
      data: jobs,
    });
  } catch (error) {
    next(error);
  }
};

exports.fetchSingleJob = async (req, res) => {
  const { id } = req.params;
  const job = await Job.findById(id);

  if (!job) {
    return res.status(404).json({
      error: "Job not found!",
    });
  }

  res.json(job);
};

exports.updateJob = async (req, res) => {
  const id = req.params.id;
  const job = await Job.findOneAndUpdate({ _id: id }, req.body, {
    returnDocument: "after",
  });

  if (!job) {
    return res.status(401).json({
      error: "Job not found!",
    });
  }

  res.json(job);
};

exports.deleteJob = async (req, res, next) => {
  try {
    const id = req.params.id;

    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({
        error: "Job not found!",
      });
    }

    res.json({ message: "job deleted successfully!" });
  } catch (error) {
    next(error);
  }
};
