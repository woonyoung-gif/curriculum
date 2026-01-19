// ===== Main Application Logic =====
class EducationApp {
    constructor() {
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.selectedStandard = null;
        this.filteredStandards = [];

        this.initializeElements();
        this.initializeEventListeners();
        this.loadInitialData();
    }

    initializeElements() {
        // Search elements
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.filterChips = document.querySelectorAll('.chip');

        // Display elements
        this.standardsList = document.getElementById('standardsList');
        this.resourcesList = document.getElementById('resourcesList');
        this.standardsCount = document.getElementById('standardsCount');
        this.resourcesCount = document.getElementById('resourcesCount');
        this.totalStandards = document.getElementById('totalStandards');
        this.totalResources = document.getElementById('totalResources');

        // Chatbot elements
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotContainer = document.getElementById('chatbotContainer');
        this.chatbotClose = document.getElementById('chatbotClose');
    }

    initializeEventListeners() {
        // Search functionality
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // Filter chips
        this.filterChips.forEach(chip => {
            chip.addEventListener('click', (e) => this.handleFilterChange(e.target));
        });

        // Chatbot toggle
        this.chatbotToggle.addEventListener('click', () => this.toggleChatbot());
        this.chatbotClose.addEventListener('click', () => this.toggleChatbot());
    }

    loadInitialData() {
        // Update header stats
        this.totalStandards.textContent = educationData.standards.length;
        this.totalResources.textContent = educationData.resources.length;

        // Animate numbers
        this.animateNumber(this.totalStandards, 0, educationData.standards.length, 1000);
        this.animateNumber(this.totalResources, 0, educationData.resources.length, 1000);

        // Load all standards initially
        this.filteredStandards = [...educationData.standards];
        this.renderStandards();
    }

    animateNumber(element, start, end, duration) {
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const current = Math.floor(start + (end - start) * progress);
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    handleSearch() {
        this.searchQuery = this.searchInput.value.trim().toLowerCase();
        this.filterAndRenderStandards();
    }

    handleFilterChange(chip) {
        // Update active chip
        this.filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        // Update filter
        this.currentFilter = chip.getAttribute('data-course');
        this.filterAndRenderStandards();
    }

    filterAndRenderStandards() {
        let filtered = educationData.standards;

        // Apply course filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(std => std.course === this.currentFilter);
        }

        // Apply search query
        if (this.searchQuery) {
            filtered = filtered.filter(std =>
                std.code.toLowerCase().includes(this.searchQuery) ||
                std.description.toLowerCase().includes(this.searchQuery) ||
                std.course.toLowerCase().includes(this.searchQuery)
            );
        }

        this.filteredStandards = filtered;
        this.renderStandards();
    }

    renderStandards() {
        this.standardsList.innerHTML = '';

        if (this.filteredStandards.length === 0) {
            this.standardsList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔍</div>
                    <p>검색 결과가 없습니다.<br>다른 키워드로 검색해보세요.</p>
                </div>
            `;
            this.standardsCount.textContent = '0';
            return;
        }

        this.filteredStandards.forEach(standard => {
            const item = this.createStandardItem(standard);
            this.standardsList.appendChild(item);
        });

        this.standardsCount.textContent = this.filteredStandards.length;
    }

    createStandardItem(standard) {
        const item = document.createElement('div');
        item.className = 'standard-item';
        item.setAttribute('data-code', standard.code);

        const code = document.createElement('span');
        code.className = 'standard-code';
        code.textContent = standard.code;

        const course = document.createElement('span');
        course.className = 'standard-course';
        course.textContent = standard.course;

        const description = document.createElement('div');
        description.className = 'standard-description';
        description.textContent = standard.description;

        item.appendChild(code);
        item.appendChild(course);
        item.appendChild(description);

        // Click handler
        item.addEventListener('click', () => this.selectStandard(standard, item));

        return item;
    }

    selectStandard(standard, itemElement) {
        // Update selected state
        document.querySelectorAll('.standard-item').forEach(item => {
            item.classList.remove('selected');
        });
        itemElement.classList.add('selected');

        this.selectedStandard = standard;
        this.renderResources(standard);
    }

    renderResources(standard) {
        this.resourcesList.innerHTML = '';

        const resources = standard.matchedResources.map(resId =>
            educationData.resources.find(r => r.id === resId)
        ).filter(r => r !== undefined);

        if (resources.length === 0) {
            this.resourcesList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <p>매칭된 학습 자료가 없습니다.</p>
                </div>
            `;
            this.resourcesCount.textContent = '0';
            return;
        }

        // Add standard info header
        const header = document.createElement('div');
        header.style.cssText = `
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
            border: 1px solid rgba(102, 126, 234, 0.3);
            border-radius: 12px;
            padding: 1rem;
            margin-bottom: 1rem;
        `;
        header.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--text-primary);">
                [${standard.code}] ${standard.course}
            </div>
            <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5;">
                ${standard.description}
            </div>
        `;
        this.resourcesList.appendChild(header);

        // Add resources
        resources.forEach(resource => {
            const item = this.createResourceItem(resource);
            this.resourcesList.appendChild(item);
        });

        this.resourcesCount.textContent = resources.length;
    }

    createResourceItem(resource) {
        const item = document.createElement('div');
        item.className = 'resource-item';

        const header = document.createElement('div');
        header.className = 'resource-header';

        const nameDiv = document.createElement('div');

        const name = document.createElement('div');
        name.className = 'resource-name';
        name.textContent = resource.name;

        const provider = document.createElement('span');
        provider.className = 'resource-provider';
        provider.textContent = resource.provider;

        nameDiv.appendChild(name);
        header.appendChild(nameDiv);
        header.appendChild(provider);

        const link = document.createElement('a');
        link.className = 'resource-link';
        link.href = resource.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.innerHTML = `
            <span>자료 바로가기</span>
            <span>→</span>
        `;

        item.appendChild(header);
        item.appendChild(link);

        return item;
    }

    toggleChatbot() {
        this.chatbotContainer.classList.toggle('active');

        if (this.chatbotContainer.classList.contains('active')) {
            this.chatbotToggle.style.display = 'none';
        } else {
            this.chatbotToggle.style.display = 'flex';
        }
    }
}

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new EducationApp();

    // Add some visual feedback on load
    console.log('%c교육과정 자료 매칭 시스템', 'color: #667eea; font-size: 24px; font-weight: bold;');
    console.log('%c성취기준:', educationData.standards.length, 'color: #4facfe; font-size: 14px;');
    console.log('%c학습자료:', educationData.resources.length, 'color: #00f2fe; font-size: 14px;');
});
