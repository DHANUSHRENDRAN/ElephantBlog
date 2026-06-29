import mongoose from "mongoose";

const ElephantSchema = new mongoose.Schema({
  type: String,
  description: String,
});

export default mongoose.models.Elephant ||
  mongoose.model("Elephant", ElephantSchema);
