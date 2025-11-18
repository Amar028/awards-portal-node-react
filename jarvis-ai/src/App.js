import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  const addMessage = (type, content) => {
    setMessages(prev => [...prev, { type, content, timestamp: new Date() }]);
  };

  const speak = (text) => {
    if (synthRef.current) {
      synthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      synthRef.current.speak(utterance);
    }
  };

  const getAIResponse = async (query) => {
    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: query }),
      });

      if (response.ok) {
        const data = await response.json();
        return data.response;
      } else {
        return 'I am currently operating in offline mode. I can help you with time, date, calculations, and basic commands. For advanced AI features, please ensure the backend server is running.';
      }
    } catch (error) {
      return 'I am currently operating in offline mode. I can help you with time, date, calculations, and basic commands.';
    }
  };

  const handleCommand = async (command) => {
    setIsProcessing(true);
    addMessage('user', command);
    
    const lowerCommand = command.toLowerCase();
    let responseText = '';

    if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
      responseText = 'Hello! I am JARVIS, your personal AI assistant. How may I assist you today?';
    } else if (lowerCommand.includes('time')) {
      const now = new Date();
      responseText = `The current time is ${now.toLocaleTimeString()}.`;
    } else if (lowerCommand.includes('date')) {
      const now = new Date();
      responseText = `Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
    } else if (lowerCommand.includes('weather')) {
      responseText = 'I would need to connect to a weather API to provide real-time weather information. This feature can be enabled with an API key.';
    } else if (lowerCommand.includes('calculate') || lowerCommand.includes('what is')) {
      try {
        const mathExpression = command.match(/[\d+\-*/().]+/g);
        if (mathExpression) {
          // eslint-disable-next-line no-eval
          const result = eval(mathExpression.join(''));
          responseText = `The result is ${result}.`;
        } else {
          responseText = 'I could not parse that calculation. Please try again.';
        }
      } catch (error) {
        responseText = 'I encountered an error processing that calculation.';
      }
    } else if (lowerCommand.includes('who are you') || lowerCommand.includes('what are you')) {
      responseText = 'I am JARVIS, Just A Rather Very Intelligent System. I am your personal AI assistant, designed to help you with various tasks through voice commands.';
    } else if (lowerCommand.includes('thank you') || lowerCommand.includes('thanks')) {
      responseText = 'You are welcome, sir. Always happy to assist.';
    } else {
      responseText = await getAIResponse(command);
    }

    addMessage('jarvis', responseText);
    speak(responseText);
    setIsProcessing(false);
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        handleCommand(speechResult);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      addMessage('system', 'Speech recognition is not supported in this browser.');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleTextInput = (e) => {
    e.preventDefault();
    const input = e.target.elements.textInput.value.trim();
    if (input) {
      handleCommand(input);
      e.target.reset();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-jarvis-darker via-jarvis-dark to-black text-white flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold mb-2 bg-gradient-to-r from-jarvis-blue to-blue-400 bg-clip-text text-transparent">
            JARVIS
          </h1>
          <p className="text-gray-400 text-sm tracking-widest">JUST A RATHER VERY INTELLIGENT SYSTEM</p>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <button
              onClick={toggleListening}
              className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-300 ${
                isListening
                  ? 'bg-jarvis-blue shadow-[0_0_60px_rgba(0,212,255,0.8)] animate-pulse-slow'
                  : 'bg-jarvis-blue/20 shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:bg-jarvis-blue/30'
              }`}
            >
              <div className={`w-32 h-32 rounded-full border-4 border-white flex items-center justify-center ${
                isListening ? 'animate-glow' : ''
              }`}>
                {isListening ? (
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </button>
            {isProcessing && (
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-jarvis-blue rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-jarvis-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-3 h-3 bg-jarvis-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            )}
          </div>
          <p className="mt-6 text-jarvis-blue text-lg">
            {isListening ? 'Listening...' : 'Click to speak'}
          </p>
        </div>

        <form onSubmit={handleTextInput} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              name="textInput"
              placeholder="Or type your command here..."
              className="flex-1 bg-jarvis-dark/50 border border-jarvis-blue/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-jarvis-blue transition-colors"
            />
            <button
              type="submit"
              className="bg-jarvis-blue hover:bg-jarvis-blue/80 text-jarvis-darker font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Send
            </button>
          </div>
        </form>

        <div className="bg-jarvis-dark/30 backdrop-blur-sm border border-jarvis-blue/20 rounded-lg p-6 max-h-96 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4 text-jarvis-blue">Conversation</h2>
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Start a conversation by clicking the microphone or typing a command
            </p>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-blue-600/20 border border-blue-500/30 ml-8'
                      : msg.type === 'jarvis'
                      ? 'bg-jarvis-blue/10 border border-jarvis-blue/30 mr-8'
                      : 'bg-gray-700/20 border border-gray-600/30'
                  }`}
                >
                  <p className="text-xs text-gray-400 mb-1">
                    {msg.type === 'user' ? 'You' : msg.type === 'jarvis' ? 'JARVIS' : 'System'}
                  </p>
                  <p className="text-white">{msg.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>Try saying: "Hello", "What time is it?", "Calculate 25 times 4", "Who are you?"</p>
        </div>
      </div>
    </div>
  );
}

export default App;
