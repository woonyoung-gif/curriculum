// ===== Chatbot Logic =====
class EducationChatbot {
    constructor() {
        this.messagesContainer = document.getElementById('chatbotMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('chatSend');
        this.context = {
            lastQuery: null,
            selectedCourse: null,
            conversationHistory: []
        };

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Send button click
        this.sendButton.addEventListener('click', () => this.handleUserMessage());

        // Enter key press
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleUserMessage();
            }
        });

        // Quick reply buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-reply')) {
                const query = e.target.getAttribute('data-query');
                this.processUserMessage(query);
            }
        });
    }

    handleUserMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        this.processUserMessage(message);
        this.chatInput.value = '';
    }

    processUserMessage(message) {
        // Add user message to chat
        this.addMessage(message, 'user');

        // Save to conversation history
        this.context.conversationHistory.push({
            role: 'user',
            content: message
        });

        // Process and respond
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response.text, 'bot', response.data);

            this.context.conversationHistory.push({
                role: 'bot',
                content: response.text
            });
        }, 500);
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Detect course intent
        if (lowerMessage.includes('초등') || lowerMessage.includes('과학')) {
            return this.handleCourseQuery('초등 과학(3~4학년)');
        }

        if (lowerMessage.includes('일반사회') || lowerMessage.includes('사회')) {
            return this.handleCourseQuery('중학교 일반사회');
        }

        if (lowerMessage.includes('국어') || lowerMessage.includes('읽기')) {
            return this.handleCourseQuery('중학교 국어(읽기)');
        }

        // Detect standard code
        const codeMatch = message.match(/[0-9]+(과|사|국)[0-9]{2}-[0-9]{2}/);
        if (codeMatch) {
            return this.handleStandardQuery(codeMatch[0]);
        }

        // Keyword search
        if (lowerMessage.includes('힘') || lowerMessage.includes('무게')) {
            return this.handleKeywordSearch('힘');
        }

        if (lowerMessage.includes('동물') || lowerMessage.includes('식물')) {
            return this.handleKeywordSearch('생물');
        }

        if (lowerMessage.includes('민주') || lowerMessage.includes('정치')) {
            return this.handleKeywordSearch('민주');
        }

        if (lowerMessage.includes('문화')) {
            return this.handleKeywordSearch('문화');
        }

        if (lowerMessage.includes('읽기') || lowerMessage.includes('독서')) {
            return this.handleKeywordSearch('읽기');
        }

        // General help
        if (lowerMessage.includes('도움') || lowerMessage.includes('사용법') || lowerMessage.includes('어떻게')) {
            return this.handleHelp();
        }

        // Default response
        return this.handleDefault();
    }

    handleCourseQuery(courseName) {
        const standards = educationData.standards.filter(s => s.course === courseName);

        let text = `${courseName}에 대한 성취기준을 찾았습니다! 📚\n\n`;
        text += `총 ${standards.length}개의 성취기준이 있습니다.\n\n`;
        text += `주요 성취기준:\n`;

        standards.slice(0, 3).forEach(std => {
            text += `• [${std.code}] ${std.description.substring(0, 40)}...\n`;
        });

        text += `\n왼쪽 패널에서 전체 목록을 확인하실 수 있습니다!`;

        return {
            text: text,
            data: {
                type: 'course',
                course: courseName,
                standards: standards
            }
        };
    }

    handleStandardQuery(code) {
        const standard = educationData.standards.find(s => s.code === code);

        if (!standard) {
            return {
                text: `죄송합니다. "${code}" 성취기준을 찾을 수 없습니다. 😥\n\n다른 성취기준 코드를 입력해주세요!`,
                data: null
            };
        }

        const resources = standard.matchedResources.map(resId =>
            educationData.resources.find(r => r.id === resId)
        );

        let text = `[${standard.code}] 성취기준을 찾았습니다! ✨\n\n`;
        text += `📖 ${standard.description}\n\n`;
        text += `🎯 매칭된 학습 자료 (${resources.length}개):\n`;

        resources.forEach((res, idx) => {
            text += `${idx + 1}. ${res.name}\n`;
        });

        text += `\n오른쪽 패널에서 자세한 정보를 확인하세요!`;

        return {
            text: text,
            data: {
                type: 'standard',
                standard: standard,
                resources: resources
            }
        };
    }

    handleKeywordSearch(keyword) {
        const keywordMap = {
            '힘': ['힘', '무게', '저울', '지레', '빗면'],
            '생물': ['동물', '식물', '생김새', '환경', '분류'],
            '민주': ['민주주의', '정치', '시민'],
            '문화': ['문화', '미디어'],
            '읽기': ['읽기', '독서', '글']
        };

        const searchTerms = keywordMap[keyword] || [keyword];
        const matchedStandards = educationData.standards.filter(std =>
            searchTerms.some(term => std.description.includes(term))
        );

        if (matchedStandards.length === 0) {
            return this.handleDefault();
        }

        let text = `"${keyword}" 관련 성취기준을 ${matchedStandards.length}개 찾았습니다! 🔍\n\n`;

        matchedStandards.slice(0, 3).forEach(std => {
            text += `• [${std.code}] ${std.description.substring(0, 50)}...\n`;
        });

        if (matchedStandards.length > 3) {
            text += `\n외 ${matchedStandards.length - 3}개 더 있습니다.`;
        }

        return {
            text: text,
            data: {
                type: 'keyword',
                keyword: keyword,
                standards: matchedStandards
            }
        };
    }

    handleHelp() {
        return {
            text: `안녕하세요! 교육과정 자료 추천 도우미 사용법입니다. 😊\n\n` +
                `📌 다음과 같이 질문해보세요:\n\n` +
                `1️⃣ 교과명으로 검색\n` +
                `   예: "초등 과학 자료 찾아줘"\n\n` +
                `2️⃣ 성취기준 코드로 검색\n` +
                `   예: "4과01-01"\n\n` +
                `3️⃣ 키워드로 검색\n` +
                `   예: "힘과 무게 관련 자료"\n\n` +
                `무엇이든 물어보세요! 💬`,
            data: null
        };
    }

    handleDefault() {
        const suggestions = [
            '초등 과학 자료를 찾고 계신가요?',
            '중학교 일반사회 자료를 찾고 계신가요?',
            '중학교 국어 읽기 자료를 찾고 계신가요?',
            '성취기준 코드를 입력해주세요 (예: 4과01-01)',
            '키워드를 입력해주세요 (예: 힘, 동물, 민주주의)'
        ];

        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

        return {
            text: `죄송합니다. 잘 이해하지 못했습니다. 😅\n\n${randomSuggestion}\n\n더 구체적으로 말씀해주시면 도움을 드리겠습니다!`,
            data: null
        };
    }

    addMessage(text, type, data = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = type === 'bot' ? '🤖' : '👤';

        const content = document.createElement('div');
        content.className = 'message-content';

        // Split text by newlines and create paragraphs
        const paragraphs = text.split('\n').filter(p => p.trim());
        paragraphs.forEach(p => {
            const para = document.createElement('p');
            para.textContent = p;
            content.appendChild(para);
        });

        // Add quick actions if data is provided
        if (data && type === 'bot') {
            const actions = this.createQuickActions(data);
            if (actions) {
                content.appendChild(actions);
            }
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    createQuickActions(data) {
        if (!data) return null;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'quick-replies';

        if (data.type === 'course' && data.standards) {
            data.standards.slice(0, 3).forEach(std => {
                const btn = document.createElement('button');
                btn.className = 'quick-reply';
                btn.setAttribute('data-query', std.code);
                btn.textContent = std.code;
                actionsDiv.appendChild(btn);
            });
        }

        if (data.type === 'keyword' && data.standards) {
            data.standards.slice(0, 3).forEach(std => {
                const btn = document.createElement('button');
                btn.className = 'quick-reply';
                btn.setAttribute('data-query', std.code);
                btn.textContent = std.code;
                actionsDiv.appendChild(btn);
            });
        }

        return actionsDiv.children.length > 0 ? actionsDiv : null;
    }
}

// Initialize chatbot when DOM is loaded
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new EducationChatbot();
});
