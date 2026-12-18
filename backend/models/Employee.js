const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    employeeId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, match: [/^\d{10}$/, "Phone must be 10 digits"] },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    designation: { type: String, trim: true },
    joiningDate: { type: Date, default: Date.now },
    salary: { type: Number, min: 0 },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    leaveBalance: {
      casual: { type: Number, default: 12 },
      sick: { type: Number, default: 10 },
      earned: { type: Number, default: 15 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);