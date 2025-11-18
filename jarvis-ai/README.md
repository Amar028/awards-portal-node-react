# 🤖 JARVIS - AI Voice Assistant

A sophisticated AI voice assistant inspired by Iron Man's JARVIS, featuring voice recognition, text-to-speech, and a beautiful futuristic UI.

## ✨ Features

- 🎤 **Voice Recognition**: Speak commands naturally using Web Speech API
- 🔊 **Text-to-Speech**: JARVIS responds with voice feedback
- 💬 **Text Input**: Type commands as an alternative to voice
- 🎨 **Futuristic UI**: Dark theme with glowing animations and smooth transitions
- 🧠 **Smart Commands**: Built-in commands for time, date, calculations, and more
- 🔌 **AI Integration Ready**: Easy integration with OpenAI, Gemini, or other AI services
- 📱 **Responsive Design**: Works on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ installed
- Modern web browser with Web Speech API support (Chrome, Edge recommended)

### Installation

1. **Start the Backend Server**:
```bash
cd jarvis-ai/server
npm install
npm start
```

The server will run on `http://localhost:3001`

2. **Start the Frontend** (in a new terminal):
```bash
cd jarvis-ai
npm install
npm start
```

The app will open at `http://localhost:3000`

## 🎯 Usage

### Voice Commands

Click the glowing microphone button and try these commands:

- **Greetings**: "Hello", "Hi JARVIS"
- **Time**: "What time is it?"
- **Date**: "What's today's date?"
- **Calculations**: "Calculate 25 times 4", "What is 100 divided by 5?"
- **Identity**: "Who are you?", "What are you?"
- **Help**: "What can you do?"

### Text Commands

Type any command in the input field and press Send or Enter.

## 🔧 Configuration

### Adding AI Integration

To enable advanced AI features, add your API key to `server/.env`:

```env
# For OpenAI GPT
OPENAI_API_KEY=your_openai_api_key_here

# OR for Google Gemini
GEMINI_API_KEY=your_gemini_api_key_here
```

### Adding Weather API

```env
WEATHER_API_KEY=your_openweathermap_api_key_here
```

## 🏗️ Project Structure

```
jarvis-ai/
├── src/
│   ├── App.js          # Main React component with voice logic
│   ├── index.css       # Tailwind CSS imports
│   └── index.js        # React entry point
├── server/
│   ├── index.js        # Express backend server
│   ├── .env            # Environment variables
│   └── package.json    # Server dependencies
├── public/
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Frontend dependencies
```

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  jarvis: {
    blue: '#00d4ff',    // Primary accent color
    dark: '#0a0e27',    // Background color
    darker: '#050814',  // Darker background
  }
}
```

### Adding New Commands

Edit `src/App.js` in the `handleCommand` function:

```javascript
else if (lowerCommand.includes('your command')) {
  responseText = 'Your response here';
}
```

### Backend Responses

Edit `server/index.js` to add new API responses or integrate external services.

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Safari (Limited speech recognition)
- ⚠️ Firefox (No native speech recognition)

## 🔒 Privacy

- All voice processing happens in your browser
- No audio data is sent to external servers (unless you integrate external AI services)
- Backend server runs locally on your machine

## 🚧 Future Enhancements

- [ ] Multi-language support
- [ ] Custom wake word detection
- [ ] Task scheduling and reminders
- [ ] Smart home integration
- [ ] Email and calendar management
- [ ] News and weather updates
- [ ] Music playback control
- [ ] File system operations

## 📝 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 💡 Tips

1. **Microphone Permission**: Grant microphone access when prompted
2. **Quiet Environment**: Works best in low-noise environments
3. **Clear Speech**: Speak clearly and at a normal pace
4. **Browser Choice**: Use Chrome or Edge for best results

## 🆘 Troubleshooting

**Voice recognition not working?**
- Check microphone permissions in browser settings
- Ensure you're using HTTPS or localhost
- Try Chrome or Edge browser

**Backend connection failed?**
- Ensure the server is running on port 3001
- Check for CORS issues in browser console
- Verify no firewall is blocking the connection

**No voice response?**
- Check system volume settings
- Ensure text-to-speech is enabled in browser
- Try a different browser

---

Built with ❤️ using React, Tailwind CSS, and Express.js
