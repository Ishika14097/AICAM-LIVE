const video = document.getElementById('cam');
const canvas = document.getElementById('overlay');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const messagesEl = document.getElementById('messages');
const promptEl = document.getElementById('prompt');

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

// Match canvas size to video and draw overlay
setInterval(function() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
}, 1000);

// Send a message in the chat
function sendMessage() {
  const text = promptEl.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  promptEl.value = '';

  // Placeholder AI reply for now
  setTimeout(function() {
    addMessage("Got it! AI background features are coming in the next step.", 'ai');
  }, 600);
}

// Add a message bubble to the chat
function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Allow pressing Enter to send
promptEl.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') sendMessage();
});