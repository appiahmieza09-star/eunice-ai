// Dashboard - Eunice AI
const chatArea = document.getElementById('chatArea');
const userInput = document.getElementById('userInput');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');

let messageCount = 0;
const maxMessages = 10;

// Eunice responses based on what user says
const euniceResponses = [
  "Nice! That's very you 😄 Keep going — I'm picking up your vibe!",
  "Ohhh I like that! Short and straight to the point. Very you 💜",
  "Interesting! So you're the type that keeps it real. I love that 🔥",
  "Got it! You don't waste words. I'm taking notes 📝",
  "Haha that's such a vibe 😂 I'm starting to sound like you already!",
  "See that's exactly what I needed to hear. You're teaching me so well 🧠",
  "Okay okay I see you! Casual but warm. That's your style 💬",
  "That response is SO you. I'm literally becoming your twin right now 👯",
  "You know what, I think I'm starting to get you. A few more and I'll be ready! 💜",
  "🎉 YES! I think I've got enough to start replying for you! You can now add contacts and activate me!",
];

// Time formatter
function getTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Add message to chat
function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `chat-bubble ${sender}`;

  if (sender === 'eunice') {
    div.innerHTML = `
      <div class="bubble-avatar">E</div>
      <div class="bubble-content">
        <p>${text}</p>
        <span class="bubble-time">${getTime()}</span>
      </div>
    `;
  } else {
    div.innerHTML = `
      <div class="bubble-content user-bubble">
        <p>${text}</p>
        <span class="bubble-time">${getTime()}</span>
      </div>
    `;
  }

  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}

// Show typing indicator
function showTyping() {
  const div = document.createElement('div');
  div.className = 'chat-bubble eunice typing-indicator';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="bubble-avatar">E</div>
    <div class="bubble-content">
      <div class="typing">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}

// Remove typing indicator
function removeTyping() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) indicator.remove();
}

// Update progress bar
function updateProgress() {
  const percent = Math.min((messageCount / maxMessages) * 100, 100);
  progressFill.style.width = percent + '%';
  progressPercent.textContent = Math.round(percent) + '%';

  if (messageCount >= maxMessages) {
    document.querySelector('.progress-hint').textContent = '✅ Eunice is ready to reply for you! Go add your contacts.';
    document.querySelector('.progress-hint').style.color = '#7C3AED';
  }
}

// Send message
function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  // Add user message
  addMessage(text, 'user');
  userInput.value = '';
  messageCount++;
  updateProgress();

  // Show typing then Eunice replies
  setTimeout(() => {
    showTyping();
    setTimeout(() => {
      removeTyping();
      const response = euniceResponses[Math.min(messageCount - 1, euniceResponses.length - 1)];
      addMessage(response, 'eunice');
    }, 1500);
  }, 500);
}

// Enter key to send
function handleKeyPress(e) {
  if (e.key === 'Enter') sendMessage();
}