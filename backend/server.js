const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/peer_notes', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Example Schema
const NoteSchema = new mongoose.Schema({
  title: String,
  content: String,
});

const Note = mongoose.model('Note', NoteSchema);

// Routes
app.get('/', (req, res) => {
  res.send('Peer Notes backend is running 🚀');
});

app.post('/api/notes', async (req, res) => {
  try {
    const newNote = new Note(req.body);
    await newNote.save();
    res.json({ message: 'Note saved successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Error saving note' });
  }
});

app.get('/api/notes', async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// Start Server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
// Existing code...
const authRoutes = require('./routes/auth');
// ...
app.use('/auth', authRoutes);
// ...
// Existing code in server.js...

// Chatbot Endpoint
app.post('/chatbot', (req, res) => {
  const userMessage = req.body.message.toLowerCase();
  let reply = '';

  // Predefined responses for app-specific queries
  const responses = {
    python: "🐍 Python notes cover basics like variables, loops, and functions. Check out our Python section for shared notes!",
    "engineering mathematics": "📐 Engineering Math includes calculus and algebra. Browse our notes for differentiation and integration tips!",
    "engineering graphics": "📊 Engineering Graphics focuses on technical drawings. Find CAD examples in our notes!",
    "html/css": "🌐 HTML/CSS is for web basics. Upload or view notes on semantic elements and styling!",
    aiml: "🤖 AI/ML covers algorithms and applications. Explore supervised/unsupervised learning notes!",
    "communication skills": "💬 Communication Skills help with professional talks. Great for presentations!",
    quiz: "🎯 Try our AI-powered quizzes! Generate one from any note to test your knowledge.",
    summarize: "📝 Use text summarization to get quick overviews of long notes. Powered by ML!",
    bookmark: "⭐ Bookmark useful notes for quick access. Click the star on any note!",
    search: "🔍 Use the search bar to find notes by title, subject, or keywords instantly.",
    upload: "📤 Share your notes! Click 'Upload Note' to add content for others.",
    default: "🤔 I'm here to help with Peer Notes! Ask about subjects, features, or how to use the app."
  };

  // Check for keywords
  for (const key in responses) {
    if (userMessage.includes(key)) {
      reply = responses[key];
      break;
    }
  }

  // If no match, use ML for summarization or quiz if message seems like content
  if (!reply) {
    if (userMessage.includes('summarize') || userMessage.length > 50) {
      // Call ML summarization
      const python = spawn('python', ['./ml/summarize.py', userMessage]);
      python.stdout.on('data', (data) => reply = `🤖 Summary: ${data.toString().trim()}`);
      python.on('close', () => res.json({ reply }));
      return;
    } else {
      reply = responses.default;
    }
  }

  res.json({ reply });
});

// Existing code...