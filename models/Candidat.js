import mongoose from "mongoose";

const CandidatSchema = new mongoose.Schema(
  {
    nom: String,
    email: String,
    telephone: String,
    cv: String,
  },
  { timestamps: true }
);

export default mongoose.models.Candidat ||
mongoose.model("Candidat", CandidatSchema);