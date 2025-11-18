const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const builtInResponses = {
  greetings: [
    'Hello! How may I assist you today?',
    'Greetings! What can I do for you?',
    'Good day! How can I help?'
  ],
  capabilities: [
    'I can help you with time, date, calculations, weather information, and general queries.',
    'My capabilities include voice recognition, natural language processing, and task automation.',
    'I am designed to assist with various tasks through voice and text commands.'
  ],
  unknown: [
    'I am not sure I understand. Could you rephrase that?',
    'I did not quite catch that. Could you try again?',
    'I am still learning. Could you ask in a different way?'
  ]
};

function getRandomResponse(category) {
  const responses = builtInResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

function generateResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return getRandomResponse('greetings');
  }
  
  if (lowerMessage.includes('what can you do') || lowerMessage.includes('your capabilities') || lowerMessage.includes('help')) {
    return getRandomResponse('capabilities');
  }
  
  if (lowerMessage.includes('joke')) {
    const jokes = [
      'Why do programmers prefer dark mode? Because light attracts bugs!',
      'Why did the AI go to therapy? It had too many neural issues!',
      'What do you call an AI that sings? A-Dell!'
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }
  
  if (lowerMessage.includes('weather')) {
    return 'To provide real-time weather information, I would need to be connected to a weather API service. You can add an API key from services like OpenWeatherMap.';
  }
  
  if (lowerMessage.includes('news')) {
    return 'To fetch the latest news, I would need to be connected to a news API service. You can integrate services like NewsAPI for real-time updates.';
  }
  
  if (lowerMessage.includes('remind') || lowerMessage.includes('reminder')) {
    return 'Reminder functionality can be implemented by integrating a database and scheduling system. This feature is on the roadmap!';
  }
  
  if (lowerMessage.includes('search') || lowerMessage.includes('find')) {
    return 'Search functionality can be enhanced by integrating with search engines or knowledge bases. Currently operating in basic mode.';
  }
  
  return 'I understand your query. For advanced AI responses, you can integrate this system with OpenAI GPT, Google Gemini, or other AI services by adding your API key to the .env file.';
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (process.env.OPENAI_API_KEY) {
      return res.json({
        response: 'OpenAI integration ready. Add your implementation here.',
        source: 'openai'
      });
    }
    
    if (process.env.GEMINI_API_KEY) {
      return res.json({
        response: 'Gemini integration ready. Add your implementation here.',
        source: 'gemini'
      });
    }

    const response = generateResponse(message);
    
    res.json({
      response,
      source: 'built-in'
    });
    
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online',
    timestamp: new Date().toISOString(),
    aiProvider: process.env.OPENAI_API_KEY ? 'openai' : process.env.GEMINI_API_KEY ? 'gemini' : 'built-in'
  });
});

app.listen(PORT, () => {
  console.log(`🤖 JARVIS Backend Server running on http://localhost:${PORT}`);
  console.log(`📡 API Endpoint: http://localhost:${PORT}/api/chat`);
  console.log(`💚 Health Check: http://localhost:${PORT}/api/health`);
  
  if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
    console.log('⚠️  No AI API key detected. Running in basic mode.');
    console.log('💡 Add OPENAI_API_KEY or GEMINI_API_KEY to .env for advanced AI features.');
  }
});
