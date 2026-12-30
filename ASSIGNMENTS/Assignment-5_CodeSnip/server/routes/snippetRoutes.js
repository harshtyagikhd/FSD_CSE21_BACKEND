import express from 'express';
import Snippet from '../models/Snippet.js';

const router = express.Router();

// GET all snippets with search, language, subject, and favorite filters
router.get('/', async (req, res) => {
  try {
    const { search, lang, subject, favorite, sort } = req.query;
    const filter = {};

    if (lang && lang !== 'All') filter.language = lang;
    if (subject && subject !== 'All') filter.subject = subject;
    if (favorite === 'true') filter.isFavorite = true;
    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ title: rx }, { description: rx }, { code: rx }, { tags: rx }];
    }

    let order = { isFavorite: -1, createdAt: -1 };
    if (sort === 'popular') order = { copies: -1, createdAt: -1 };
    if (sort === 'newest') order = { createdAt: -1 };

    const snippets = await Snippet.find(filter).sort(order);
    res.json(snippets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET vault summary statistics
router.get('/stats', async (req, res) => {
  try {
    const all = await Snippet.find({}, 'language isFavorite memorized copies');
    const languages = new Set(all.map((s) => s.language)).size;
    res.json({
      total: all.length,
      favorites: all.filter((s) => s.isFavorite).length,
      memorized: all.filter((s) => s.memorized).length,
      totalCopies: all.reduce((sum, s) => sum + (s.copies || 0), 0),
      languages,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET one snippet (used for shareable link /s/:id)
router.get('/:id', async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    res.json(snippet);
  } catch (err) {
    res.status(400).json({ message: 'Invalid snippet ID' });
  }
});

// POST create a new snippet
router.post('/', async (req, res) => {
  try {
    const snippet = await Snippet.create(req.body);
    res.status(201).json(snippet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST bulk import JSON backup
router.post('/import', async (req, res) => {
  try {
    const items = Array.isArray(req.body) ? req.body : [];
    if (items.length === 0) return res.status(400).json({ message: 'No snippets provided for import' });
    const cleaned = items.map(({ title, language, subject, tags, description, code, isFavorite }) => ({
      title, language, subject, tags, description, code, isFavorite,
    }));
    const saved = await Snippet.insertMany(cleaned);
    res.status(201).json({ imported: saved.length });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update snippet
router.put('/:id', async (req, res) => {
  try {
    const snippet = await Snippet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    res.json(snippet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH toggle favorite
router.patch('/:id/favorite', async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    snippet.isFavorite = !snippet.isFavorite;
    await snippet.save();
    res.json(snippet);
  } catch (err) {
    res.status(400).json({ message: 'Invalid snippet ID' });
  }
});

// PATCH toggle memorized (Exam Prep mode)
router.patch('/:id/memorized', async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    snippet.memorized = !snippet.memorized;
    await snippet.save();
    res.json(snippet);
  } catch (err) {
    res.status(400).json({ message: 'Invalid snippet ID' });
  }
});

// PATCH increment copy counter
router.patch('/:id/copy', async (req, res) => {
  try {
    const snippet = await Snippet.findByIdAndUpdate(
      req.params.id,
      { $inc: { copies: 1 } },
      { new: true }
    );
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    res.json(snippet);
  } catch (err) {
    res.status(400).json({ message: 'Invalid snippet ID' });
  }
});

// DELETE snippet
router.delete('/:id', async (req, res) => {
  try {
    const snippet = await Snippet.findByIdAndDelete(req.params.id);
    if (!snippet) return res.status(404).json({ message: 'Snippet not found' });
    res.json({ message: 'Snippet deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid snippet ID' });
  }
});

export default router;
