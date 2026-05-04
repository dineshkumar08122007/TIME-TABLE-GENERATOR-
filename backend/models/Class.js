const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  section: { type: String, required: true },
  semester: { type: String, required: true },

  subjects: [
    {
      name: { type: String, required: true },
      code: { type: String, required: true },
      weeklyHours: { type: Number, required: true },
      teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher",
        required: true,
      },
    },
  ],
});

module.exports = mongoose.model("Class", classSchema);