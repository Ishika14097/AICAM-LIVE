const video = document.getElementById('cam');
const canvas = document.getElementById('overlay');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const messagesEl = document.getElementById('messages');
const promptEl = document.getElementById('prompt');

// YOUR GROQ API KEY
const GROQ_API_KEY = 'paste_your_key_here';

// Start the camera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(function(stream) {
    video.srcObject = stream;
    statusEl.textContent = 'Camera is live';
    statusEl.style.color = '#1D9E75';
  })
  .catch(function(err) {
    statusEl.textContent = 'Camera error: ' + err.message;
    statusEl.style.color = '#E24B4A';
  });

// Match canvas size to video
setInterval(function() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
}, 1000);

// Send message to Groq AI
async function sendMessage() {
  const text = promptEl.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  promptEl.value = '';
  addMessage('Thinking...', 'ai');

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + GROQ_API_KEY
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are an AI assistant built into a live camera web app. You can see the user through their webcam. Help them with background changes, answer questions, and be friendly and concise.'
          },
          {
            role: 'user',
            content: text
          }
        ]
      })
    });

    const data = await response.json();
    console.log('Groq response:', JSON.stringify(data));
const reply = data.choices?.[0]?.message?.content || data.error?.message || 'Something went wrong';

    // Remove thinking message
    messagesEl.removeChild(messagesEl.lastChild);
    addMessage(reply, 'ai');

  } catch (err) {
    messagesEl.removeChild(messagesEl.lastChild);
    addMessage('Error: ' + err.message, 'ai');
  }
}

// Add message bubble
function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Enter key to send
promptEl.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') sendMessage();
});