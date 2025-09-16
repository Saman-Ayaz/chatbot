class Chatbot {
    constructor() {
        this.messages = [];
        this.isTyping = false;
        this.responses = [
            "That's interesting! Tell me more.",
            "I understand what you're saying.",
            "Thanks for sharing that with me!",
            "How can I help you with that?",
            "That sounds great!",
            "I'm here to assist you.",
            "What would you like to know?",
            "That's a good question!",
            "I see what you mean.",
            "Let me think about that...",
            "Absolutely! I agree with you.",
            "That's quite fascinating!",
            "I appreciate you telling me that.",
            "How does that make you feel?",
            "What's your opinion on this?",
            "I'm learning so much from our conversation!",
            "That's an excellent point!",
            "Could you elaborate on that?",
            "I find that very interesting.",
            "Thanks for the information!"
        ];
        
        this.keywordResponses = {
            hello: ["Hello! Nice to meet you!", "Hi there! How are you doing today?", "Hello! What brings you here today?"],
            hi: ["Hi! How can I help you?", "Hello there!", "Hi! Great to see you!"],
            help: ["I'm here to help! What do you need assistance with?", "How can I assist you today?", "I'd be happy to help!"],
            thanks: ["You're very welcome!", "Happy to help!", "My pleasure!"],
            thank: ["You're welcome!", "Anytime!", "Glad I could help!"],
            bye: ["Goodbye! Have a great day!", "See you later!", "Farewell! Take care!"],
            goodbye: ["Goodbye! It was nice chatting with you!", "Take care!", "See you soon!"],
            how: ["That's a great question! Let me help you with that.", "I'll do my best to explain.", "Good question!"],
            what: ["Let me help you understand that better.", "That's something I can help explain!", "Interesting question!"],
            why: ["That's a thoughtful question.", "Let me share some insights on that.", "Great question! Here's what I think..."],
            name: ["I'm your AI assistant! You can call me Bot.", "I'm an AI chatbot designed to help you!", "I'm your friendly AI assistant!"],
            weather: ["I don't have access to current weather data, but you can check your local weather app!", "For weather updates, I'd recommend checking a weather website or app."],
            time: [`The current time is ${new Date().toLocaleTimeString()}!`, "Time flies when you're having a good conversation!"],
            date: [`Today is ${new Date().toLocaleDateString()}!`, "Hope you're having a great day today!"],
            joke: ["Why don't scientists trust atoms? Because they make up everything! 😄", "I told my computer a joke about UDP... I don't know if it got it! 😂", "Why do programmers prefer dark mode? Because light attracts bugs! 🐛"],
            funny: ["I'm glad you find me amusing! I do try to keep things light.", "Humor makes everything better, don't you think?"],
            smart: ["Thank you! I try my best to be helpful and intelligent.", "I appreciate the compliment! I'm always learning."],
            good: ["I'm glad you think so!", "Thank you! That means a lot to me.", "I try to be helpful!"],
            bad: ["I'm sorry to hear that. How can I make things better?", "I understand. Is there anything I can do to help?"],
            sad: ["I'm sorry you're feeling sad. Would you like to talk about it?", "I'm here if you need someone to listen."],
            happy: ["That's wonderful! I'm glad you're feeling happy!", "Your happiness makes me happy too!"],
            love: ["Love is a beautiful thing!", "That's so sweet!", "Love makes the world go round!"],
            hate: ["That sounds frustrating. Want to talk about what's bothering you?", "I understand that some things can be really annoying."],
            work: ["How's work going for you?", "Work can be challenging sometimes. How are you managing?", "Tell me more about your work situation."],
            school: ["How are your studies going?", "School can be tough sometimes. How are you doing with it?", "Education is so important. What are you studying?"],
            food: ["I love talking about food! What's your favorite dish?", "Food is one of life's great pleasures! What do you like to eat?"],
            music: ["Music is amazing! What kind of music do you enjoy?", "I wish I could listen to music! What's your favorite song?"],
            movie: ["Movies are great entertainment! What's your favorite film?", "I'd love to watch movies! What genre do you prefer?"],
            book: ["Books are wonderful! What are you reading lately?", "Reading is such a great hobby. Any good book recommendations?"],
            game: ["Games are fun! What do you like to play?", "Gaming is such an interesting hobby! What's your favorite game?"],
            travel: ["Travel sounds exciting! Where would you like to go?", "I'd love to travel if I could! Where have you been?"],
            money: ["Money can be stressful to think about. How are you managing your finances?", "Financial planning is important. Need any general advice?"],
            health: ["Health is so important! How are you taking care of yourself?", "I hope you're staying healthy and well!"],
            family: ["Family is precious! Tell me about yours.", "Family relationships can be complex. How is everything with your family?"],
            friend: ["Friends are so important! Tell me about your friends.", "Good friends make life better, don't they?"],
            problem: ["I'm sorry you're dealing with problems. Want to talk about it?", "Problems can be tough. Sometimes talking helps."],
            tired: ["Being tired is tough. Make sure you're getting enough rest!", "Rest is so important. I hope you can get some good sleep soon."],
            excited: ["That's awesome! What are you excited about?", "I love your enthusiasm! Tell me more!"],
            confused: ["Confusion is normal sometimes. What's puzzling you?", "I'm here to help clarify things if I can!"],
            bored: ["Boredom can be tough. Want to chat about something interesting?", "Let's find something fun to talk about!"],
            stress: ["Stress can be really hard to deal with. What's causing you stress?", "I'm sorry you're feeling stressed. Want to talk about it?"],
            awesome: ["That's fantastic!", "Awesome indeed!", "I'm so glad to hear that!"],
            cool: ["Very cool!", "That does sound cool!", "I think so too!"],
            nice: ["That's really nice!", "How nice!", "I'm glad you think so!"],
            wow: ["I know, right?", "Pretty amazing stuff!", "Wow indeed!"],
            okay: ["Alright then!", "Sounds good!", "Okay, I'm with you!"],
            yes: ["Great!", "Excellent!", "I'm glad we agree!"],
            no: ["I understand.", "That's okay.", "No problem at all."],
            maybe: ["Maybe is a fair answer!", "I understand the uncertainty.", "Sometimes maybe is the best answer."],
            sorry: ["No need to apologize!", "It's okay, don't worry about it!", "No worries at all!"]
        };

        this.initializeElements();
        this.bindEvents();
        this.setInitialTime();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.deleteChatBtn = document.getElementById('deleteChatBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
    }

    bindEvents() {
        
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        
        this.deleteChatBtn.addEventListener('click', () => this.deleteChat());

     
        this.messageInput.addEventListener('input', () => {
            const message = this.messageInput.value.trim();
            this.sendBtn.disabled = message.length === 0;
        });
    }

    setInitialTime() {
        const initialTimeElement = document.getElementById('initialTime');
        if (initialTimeElement) {
            initialTimeElement.textContent = this.formatTime(new Date());
        }
    }

    formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    sendMessage() {
        const message = this.messageInput.value.trim();
        
        if (message === '' || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        
        // Clear input and disable send button
        this.messageInput.value = '';
        this.sendBtn.disabled = true;
        this.messageInput.disabled = true;

        // Show typing indicator and generate response
        this.showTypingIndicator();
        
        // Generate bot response after a delay
        setTimeout(() => {
            this.generateBotResponse(message);
        }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const currentTime = this.formatTime(new Date());
        const avatar = sender === 'user' ? '👤' : '🤖';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${content}</p>
                <span class="message-time">${currentTime}</span>
            </div>
        `;

        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Store message
        this.messages.push({
            content: content,
            sender: sender,
            timestamp: new Date()
        });
    }

    generateBotResponse(userMessage) {
        const response = this.getIntelligentResponse(userMessage.toLowerCase());
        
        this.hideTypingIndicator();
        this.addMessage(response, 'bot');
        
        // Re-enable input
        this.messageInput.disabled = false;
        this.messageInput.focus();
    }

    getIntelligentResponse(message) {
        // Check for keyword matches
        for (const [keyword, responses] of Object.entries(this.keywordResponses)) {
            if (message.includes(keyword)) {
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }

        // Special patterns
        if (message.includes('your name') || message.includes('who are you')) {
            return "I'm your friendly AI assistant! I'm here to chat and help you with whatever you need.";
        }

        if (message.includes('how are you')) {
            return "I'm doing great, thank you for asking! How are you doing today?";
        }

        if (message.includes('what can you do')) {
            return "I can chat with you about various topics, answer questions, and just be here for a friendly conversation! What would you like to talk about?";
        }

        if (message.includes('age') && message.includes('your')) {
            return "I don't really have an age in the traditional sense since I'm an AI, but I was just created today for our conversation!";
        }

        if (message.includes('favorite') || message.includes('favourite')) {
            return "That's a great question! As an AI, I don't have personal preferences, but I love learning about what people enjoy. What about you?";
        }

        // Question patterns
        if (message.endsWith('?')) {
            const questionResponses = [
                "That's a thoughtful question! What do you think about it?",
                "Interesting question! I'd love to hear your perspective on this.",
                "Good question! How would you approach that?",
                "That makes me curious too! What's your take on it?",
                "Great question! I'm interested in your thoughts about this."
            ];
            return questionResponses[Math.floor(Math.random() * questionResponses.length)];
        }

        // Default responses
        return this.responses[Math.floor(Math.random() * this.responses.length)];
    }

    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.classList.add('show');
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.classList.remove('show');
    }

    deleteChat() {
        // Confirm before deleting
        const confirmDelete = confirm('Are you sure you want to delete the entire chat? This action cannot be undone.');
        
        if (!confirmDelete) return;

        // Clear messages array
        this.messages = [];
        
        // Remove all messages except the initial bot message
        const messages = this.chatMessages.querySelectorAll('.message');
        messages.forEach((message, index) => {
            if (index > 0) { // Keep the first message (initial greeting)
                message.style.animation = 'fadeOut 0.3s ease-out forwards';
                setTimeout(() => {
                    if (message.parentNode) {
                        message.remove();
                    }
                }, 300);
            }
        });

        // Reset input state
        this.messageInput.value = '';
        this.messageInput.disabled = false;
        this.sendBtn.disabled = true;
        this.hideTypingIndicator();
        
        // Focus back on input
        setTimeout(() => {
            this.messageInput.focus();
        }, 300);

        // Show confirmation
        setTimeout(() => {
            this.addMessage("Chat has been cleared! How can I help you today?", 'bot');
        }, 500);
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
}

// Add fade out animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
`;
document.head.appendChild(style);

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const chatbot = new Chatbot();
    
    // Add some nice welcome effects
    setTimeout(() => {
        const header = document.querySelector('.chatbot-header');
        const container = document.querySelector('.chatbot-container');
        
        if (header && container) {
            header.style.animation = 'none';
            container.style.transform = 'scale(1.02)';
            
            setTimeout(() => {
                container.style.transform = 'scale(1)';
                container.style.transition = 'transform 0.3s ease';
            }, 200);
        }
    }, 500);
});