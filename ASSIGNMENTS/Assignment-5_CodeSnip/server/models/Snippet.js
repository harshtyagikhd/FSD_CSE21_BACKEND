import mongoose from 'mongoose';

// Single clean model powers search, folders, favorites, stats, sharing & practice mode
const snippetSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    language: { type: String, required: true, default: 'javascript' },
    subject: { type: String, default: 'FSD Lab' },
    tags: { type: [String], default: [] },
    description: { type: String, default: '' },
    code: { type: String, required: true },
    isFavorite: { type: Boolean, default: false },
    memorized: { type: Boolean, default: false },
    copies: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Snippet', snippetSchema);
