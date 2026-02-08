const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const chatBuffer = document.getElementById('chat-buffer');
const clearBtn = document.getElementById('clear-chat');

function addMessage(text, isTitan = true) {
    const wrapper = document.createElement('div');
    wrapper.className = `message-wrapper ${isTitan ? 'titan' : 'user'}`;

    // Simple markdown-style formatting for code blocks
    let formattedText = text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    formattedText = formattedText.replace(/\n/g, '<br>');

    wrapper.innerHTML = `
        <div class="avatar">${isTitan ? 'UN' : 'YO'}</div>
        <div class="message-content">
            <div class="message-bubble">
                ${formattedText}
            </div>
        </div>
    `;

    chatBuffer.appendChild(wrapper);
    chatBuffer.scrollTop = chatBuffer.scrollHeight;
}

async function handleSendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    userInput.value = '';
    userInput.style.height = '30px';
    addMessage(text, false);

    // Show typing indicator or state
    const typingWrapper = document.createElement('div');
    typingWrapper.className = 'message-wrapper titan typing';
    typingWrapper.innerHTML = `
        <div class="avatar">UN</div>
        <div class="message-content">
            <div class="message-bubble">Analyzing directive...</div>
        </div>
    `;
    chatBuffer.appendChild(typingWrapper);
    chatBuffer.scrollTop = chatBuffer.scrollHeight;

    try {
        const response = await window.electronAPI.sendMessage(text);
        chatBuffer.removeChild(typingWrapper);
        addMessage(response, true);
    } catch (error) {
        chatBuffer.removeChild(typingWrapper);
        addMessage(`[ERROR] Signal lost: ${error.message}`, true);
    }
}

sendBtn.addEventListener('click', handleSendMessage);

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
});

// Auto-resize textarea
userInput.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
    if (this.scrollHeight > 200) {
        this.style.height = '200px';
        this.style.overflowY = 'auto';
    } else {
        this.style.overflowY = 'hidden';
    }
});

clearBtn.addEventListener('click', () => {
    chatBuffer.innerHTML = `
        <div class="message-wrapper titan">
            <div class="avatar">UN</div>
            <div class="message-content">
                <div class="message-bubble">
                    Buffer cleared. System ready.
                </div>
            </div>
        </div>
    `;
});
