// Rehance Landing Page Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // --- NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- MOBILE NAVIGATION DRAWER ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    
    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    // Close mobile nav drawer when clicking any link
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // --- PRIVACY & TERMS TABS ---
    const tabBtns = document.querySelectorAll('.legal-tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle panes
            tabPanes.forEach(pane => {
                if (pane.getAttribute('id') === `tab-${targetTab}`) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            });
        });
    });

    // External buttons to jump to Privacy & Terms tabs
    const legalNavBtn = document.getElementById('legal-nav-btn');
    const mobileLegalBtn = document.getElementById('mobile-legal-btn');
    
    const selectLegalTab = (tabName) => {
        const btn = document.querySelector(`.legal-tab-btn[data-tab="${tabName}"]`);
        if (btn) btn.click();
    };

    if (legalNavBtn) {
        legalNavBtn.addEventListener('click', () => selectLegalTab('privacy'));
    }
    if (mobileLegalBtn) {
        mobileLegalBtn.addEventListener('click', () => selectLegalTab('privacy'));
    }

    // --- INTERACTIVE KEYBOARD SIMULATOR ---
    
    // Keyboard Scenario Database
    const SCENARIOS = {
        raise: {
            to: "Manager",
            subject: "Discussion regarding role",
            initial: "I wanted to discuss my compensation",
            stages: [
                [
                    "...because of my expanded role.",
                    "...based on my achievements.",
                    "...relative to market rates."
                ],
                [
                    " Could we review these contributions?",
                    " When is a good time to check in?",
                    " I appreciate your feedback."
                ],
                [
                    " [Reset Demo]",
                    " Thank you for your time.",
                    " I look forward to our chat."
                ]
            ]
        },
        boundary: {
            to: "Project Lead",
            subject: "Weekend coverage requests",
            initial: "Regarding the weekend assignment",
            stages: [
                [
                    "...I have personal commitments.",
                    "...I can prioritize this first thing Monday.",
                    "...I need to manage my capacity."
                ],
                [
                    " I want to ensure high quality.",
                    " Let me know if that works.",
                    " I can outline a plan tomorrow."
                ],
                [
                    " [Reset Demo]",
                    " Thanks for understanding.",
                    " Talk to you soon."
                ]
            ]
        },
        decline: {
            to: "Organizers",
            subject: "RSVP: Social Dinner",
            initial: "Thanks for inviting me to the event",
            stages: [
                [
                    "...but I am unable to make it.",
                    "...but I have a prior conflict.",
                    "...but I need to sit this one out."
                ],
                [
                    " I hope you have a great time!",
                    " Let's catch up another day.",
                    " Thanks so much for thinking of me."
                ],
                [
                    " [Reset Demo]",
                    " Have a wonderful evening!",
                    " Cheers!"
                ]
            ]
        }
    };

    let activeScenarioKey = 'raise';
    let activeStageIndex = 0;
    let isTyping = false;
    
    const textbox = document.getElementById('keyboard-textbox');
    const toField = document.getElementById('composer-to');
    const subjectField = document.getElementById('composer-subject');
    const suggestionsContainer = document.getElementById('suggestions-list');

    // Function to load a scenario
    function loadScenario(key) {
        if (isTyping) return;
        activeScenarioKey = key;
        activeStageIndex = 0;
        
        const scen = SCENARIOS[key];
        toField.textContent = scen.to;
        subjectField.textContent = scen.subject;
        textbox.textContent = scen.initial;
        
        loadSuggestions();
    }

    // Function to render suggestions for the current stage
    function loadSuggestions() {
        suggestionsContainer.innerHTML = '';
        const scen = SCENARIOS[activeScenarioKey];
        const list = scen.stages[activeStageIndex];
        
        list.forEach(text => {
            const btn = document.createElement('button');
            btn.className = 'suggestion-pill';
            btn.textContent = text;
            btn.addEventListener('click', () => {
                handleSuggestionClick(text);
            });
            suggestionsContainer.appendChild(btn);
        });
    }

    // Typing simulation speed configuration
    const TYPING_SPEED = 20;

    // Triggered when an AI suggestion is tapped
    function handleSuggestionClick(text) {
        if (isTyping) return;
        
        // Reset Demo handling
        if (text.trim() === '[Reset Demo]') {
            loadScenario(activeScenarioKey);
            return;
        }

        isTyping = true;
        
        // Disable suggestions while typing
        suggestionsContainer.querySelectorAll('.suggestion-pill').forEach(btn => {
            btn.disabled = true;
            btn.style.opacity = '0.5';
        });

        let currentText = textbox.textContent;
        let index = 0;

        // Type out suggestion letter by letter
        const interval = setInterval(() => {
            if (index < text.length) {
                textbox.textContent = currentText + text.substring(0, index + 1);
                index++;
            } else {
                clearInterval(interval);
                isTyping = false;
                
                // Move to next stage
                if (activeStageIndex < SCENARIOS[activeScenarioKey].stages.length - 1) {
                    activeStageIndex++;
                }
                loadSuggestions();
            }
        }, TYPING_SPEED);
    }

    // Sidebar buttons selector
    const scenarioBtns = document.querySelectorAll('.scenario-btn');
    scenarioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            scenarioBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const key = btn.getAttribute('data-scenario');
            loadScenario(key);
        });
    });

    // --- VIRTUAL KEYBOARD PHYSICAL KEY CLICK SIMULATION ---
    const keys = document.querySelectorAll('.key');
    
    keys.forEach(key => {
        key.addEventListener('click', () => {
            if (isTyping) return;
            
            // Check specific keys
            const keyText = key.textContent.trim();
            
            // Play a subtle click vibration/scale effect via css
            key.style.transform = 'scale(0.85)';
            setTimeout(() => { key.style.transform = ''; }, 60);

            if (key.id === 'kb-space') {
                textbox.textContent += ' ';
            } else if (key.id === 'kb-backspace' || key.classList.contains('backspace')) {
                const text = textbox.textContent;
                if (text.length > 0) {
                    textbox.textContent = text.substring(0, text.length - 1);
                }
            } else if (key.id === 'kb-enter' || key.classList.contains('action-key')) {
                alert(`Message drafted:\n"${textbox.textContent}"`);
            } else if (keyText === '123' || key.querySelector('svg')) {
                // Feature keys - do nothing but click visual
            } else if (keyText.length === 1) {
                textbox.textContent += keyText;
            }
        });
    });

    // Initialize raise scenario on load
    loadScenario('raise');
});
