// ===================================
// NAVIGATION
// ===================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===================================
// NAVBAR SCROLL EFFECT & FLOATING BUTTON
// ===================================
const navbar = document.getElementById('navbar');
const floatingBtn = document.getElementById('floatingContactBtn');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Navbar effect
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Floating contact button
    if (currentScroll > 500) {
        floatingBtn.classList.add('visible');
    } else {
        floatingBtn.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
});

// ===================================
// SMOOTH SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// SCROLL REVEAL ANIMATION
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
const observeElements = () => {
    const elements = document.querySelectorAll(
        'section:not(.hero), .timeline-item, .skill-category, .highlight-item'
    );
    
    elements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
};

// Run on load
observeElements();

// ===================================
// DYNAMIC TERMINAL IN HERO
// ===================================
const HeroTerminal = {
    commands: [
        {
            cmd: 'whoami',
            output: 'engineering-manager | delivery-manager | automation-lead',
            delay: 1000
        },
        {
            cmd: 'ls -la projects',
            output: 'Internal Developer Platform\nKubernetes Infrastructure\nCI/CD Pipelines\nAutomation Frameworks',
            delay: 1500
        },
        {
            cmd: 'cat achievements.txt',
            output: '✓ Reduced deployment time: 2h → 5-6min (95%+)\n✓ Built platform serving 500+ engineers\n✓ Managed 2 teams (15 engineers)\n✓ Achieved 99.95% uptime',
            delay: 1500
        }
    ],
    
    currentCommandIndex: 0,
    isAutoPlaying: true,
    typingSpeed: 50,
    cycleTimeout: null, // Make timeout accessible
    isTyping: false, // Track if currently typing to prevent double-clicks
    
    init() {
        const terminalBody = document.getElementById('terminalBody');
        if (!terminalBody) return;
        
        // Initial command
        this.renderCommand(this.commands[0]);
    },
    
    renderCommand(commandData, isManual = false) {
        // Clear any pending timeouts and reset typing state
        if (this.cycleTimeout) {
            clearTimeout(this.cycleTimeout);
            this.cycleTimeout = null;
        }
        this.isTyping = false;
        
        const terminalBody = document.getElementById('terminalBody');
        if (!terminalBody) return;
        
        // Clear previous content
        terminalBody.innerHTML = '';
        
        // Create command line
        const commandLine = document.createElement('div');
        commandLine.className = 'terminal-line';
        
        const prompt = document.createElement('span');
        prompt.className = 'prompt';
        prompt.textContent = '$';
        prompt.style.color = '#4ade80'; // Explicit green color
        prompt.style.display = 'inline-block';
        prompt.style.fontWeight = '600';
        
        const command = document.createElement('span');
        command.className = 'command interactive';
        command.setAttribute('data-cmd', commandData.cmd);
        command.textContent = commandData.cmd;
        command.style.color = '#60a5fa'; // Explicit blue color for commands
        command.style.display = 'inline-block';
        
        commandLine.appendChild(prompt);
        commandLine.appendChild(command);
        
        // Create output line (initially empty) - separate from command line
        const outputLine = document.createElement('div');
        outputLine.className = 'terminal-line output fade-in';
        outputLine.id = `${commandData.cmd.replace(/\s+/g, '')}Output`;
        outputLine.style.color = '#f1f5f9';
        outputLine.style.display = 'block';
        outputLine.style.width = '100%';
        outputLine.style.marginTop = '0.5rem';
        outputLine.style.paddingLeft = '0';
        outputLine.style.opacity = '1';
        outputLine.style.visibility = 'visible';
        outputLine.style.position = 'relative';
        outputLine.style.zIndex = '10';
        
        const outputText = document.createElement('span');
        outputText.className = 'typing-text';
        outputText.style.color = '#f1f5f9';
        outputText.style.opacity = '1';
        outputText.style.visibility = 'visible';
        outputText.style.display = 'inline-block';
        outputText.style.width = '100%';
        outputText.style.fontSize = 'inherit';
        outputText.style.lineHeight = '1.5';
        
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        cursor.textContent = '_';
        cursor.style.color = '#4ade80';
        cursor.style.display = 'inline-block';
        cursor.style.marginLeft = '2px';
        
        outputLine.appendChild(outputText);
        outputLine.appendChild(cursor);
        
        // Add to terminal (output line goes AFTER command line)
        terminalBody.appendChild(commandLine);
        terminalBody.appendChild(outputLine);
        
        // Setup click handler BEFORE starting animation
        command.addEventListener('click', () => {
            if (this.isTyping) return;
            this.executeCommand(commandData.cmd);
        });
        
        // Start typing effect after delay
        setTimeout(() => {
            this.isTyping = true;
            this.typeText(outputText, commandData.output, () => {
                this.isTyping = false;
                
                if (this.isAutoPlaying) {
                    this.scheduleNextCommand();
                }
            });
        }, commandData.delay);
    },
    
    scheduleNextCommand() {
        if (this.cycleTimeout) {
            clearTimeout(this.cycleTimeout);
            this.cycleTimeout = null;
        }
        
        if (!this.isAutoPlaying) return;
        
        const waitTime = 2500;
        
        this.cycleTimeout = setTimeout(() => {
            if (!this.isAutoPlaying) return;
            
            this.currentCommandIndex = (this.currentCommandIndex + 1) % this.commands.length;
            const nextCommand = this.commands[this.currentCommandIndex];
            this.renderCommand(nextCommand);
        }, waitTime);
    },
    
    typeText(element, text, callback) {
        element.textContent = '';
        element.innerHTML = '';
        const cursor = element.nextElementSibling;
        
        let index = 0;
        let htmlContent = '';
        
        const type = () => {
            if (index < text.length) {
                const char = text[index];
                if (char === '\n') {
                    htmlContent += '<br>';
                } else {
                    htmlContent += char;
                }
                element.innerHTML = htmlContent;
                index++;
                setTimeout(type, this.typingSpeed);
            } else {
                if (cursor) {
                    cursor.style.display = 'inline-block';
                }
                if (callback) callback();
            }
        };
        
        if (cursor) {
            cursor.style.display = 'none';
        }
        type();
    },
    
    executeCommand(cmdName) {
        if (this.cycleTimeout) {
            clearTimeout(this.cycleTimeout);
            this.cycleTimeout = null;
        }
        
        const commandData = this.commands.find(cmd => cmd.cmd === cmdName);
        if (commandData) {
            const index = this.commands.indexOf(commandData);
            this.currentCommandIndex = index;
            this.renderCommand(commandData, true);
        }
    },
    
    setupInteractiveCommands() {
        // Commands are already set up in renderCommand
        // This method can be extended for additional interactions
    }
};

// Initialize terminal when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => HeroTerminal.init());
} else {
    HeroTerminal.init();
}

// ===================================
// ACTIVE NAVIGATION LINK
// ===================================
const sections = document.querySelectorAll('section[id]');

const highlightNavigation = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', highlightNavigation);

// ===================================
// CONTACT FORM HANDLING
// ===================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                showNotification('Oops! There was a problem. Please try again.', 'error');
            }
        } catch (error) {
            showNotification('Oops! There was a problem. Please try again.', 'error');
        }
    });
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <p>${message}</p>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        .notification-content svg {
            width: 24px;
            height: 24px;
            flex-shrink: 0;
        }
        .notification-content p {
            margin: 0;
            font-weight: 500;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ===================================
// TYPING EFFECT FOR HERO (Optional - DISABLED)
// ===================================
// DISABLED: This was clearing h1 textContent
// const heroTitle = document.querySelector('.hero-text h1');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     heroTitle.textContent = '';
//     let i = 0;
//     
//     function typeWriter() {
//         if (i < originalText.length) {
//             heroTitle.textContent += originalText.charAt(i);
//             i++;
//             setTimeout(typeWriter, 30);
//         }
//     }
//     
//     // Uncomment to enable typing effect
//     // setTimeout(typeWriter, 500);
// }

// ===================================
// SKILL TAGS ANIMATION
// ===================================
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.animationDelay = `${index * 0.05}s`;
});

// ===================================
// DOWNLOAD CV BUTTONS
// ===================================
const downloadButtons = document.querySelectorAll('.btn-download');
downloadButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Here you would typically trigger a file download
        showNotification('CV download will be available soon!', 'info');
        
        // Example: Trigger download
        // const link = document.createElement('a');
        // link.href = 'path/to/cv.pdf';
        // link.download = 'Oleg_Bloshenkin_CV.pdf';
        // link.click();
    });
});


// ===================================
// LAZY LOADING IMAGES
// ===================================
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ===================================
// PREVENT FORM RESUBMISSION
// ===================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c👋 Welcome to my portfolio!', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
console.log('%cInterested in the code? Check out the source on GitHub!', 'font-size: 14px; color: #64748b;');

// ===================================
// PERFORMANCE MONITORING
// ===================================
window.addEventListener('load', () => {
    // Ensure h1 text is present (fix for typing effect bug)
    const h1Element = document.querySelector('.hero-text h1');
    if (h1Element && (!h1Element.textContent || h1Element.textContent.trim() === '')) {
        h1Element.textContent = 'Engineering & Delivery Manager';
    }
});

// ===================================
// INTERACTIVE CLI (EASTER EGG)
// ===================================
const CLI = {
    init() {
        const toggle = document.getElementById('cliToggle');
        const container = document.getElementById('cliContainer');
        const input = document.getElementById('cliInput');
        const body = document.getElementById('cliBody');
        
        if (!toggle || !container || !input || !body) return;
        
        // Toggle CLI visibility
        toggle.addEventListener('click', () => {
            container.classList.toggle('active');
            if (container.classList.contains('active')) {
                input.focus();
            }
        });
        
        // Command history
        let history = [];
        let historyIndex = -1;
        
        // Add command to output
        const addOutput = (text, type = 'output') => {
            const line = document.createElement('div');
            line.className = 'cli-line';
            
            if (type === 'command') {
                line.innerHTML = `<span class="cli-prompt">$</span><span class="cli-output">${text}</span>`;
            } else if (type === 'error') {
                line.innerHTML = `<span class="cli-error">${text}</span>`;
            } else if (type === 'success') {
                line.innerHTML = `<span class="cli-success">${text}</span>`;
            } else {
                line.innerHTML = `<span class="cli-output">${text}</span>`;
            }
            
            body.appendChild(line);
            body.scrollTop = body.scrollHeight;
        };
        
        // Execute command
        const executeCommand = (cmd) => {
            const command = cmd.trim().toLowerCase();
            const parts = command.split(' ');
            const cmdName = parts[0];
            const args = parts.slice(1);
            
            // Add command to history
            history.push(cmd);
            historyIndex = history.length;
            
            // Show command
            addOutput(cmd, 'command');
            
            // Execute
            switch (cmdName) {
                case 'help':
                    addOutput('Available commands:');
                    addOutput('  help       - Show this help message');
                    addOutput('  about      - About me');
                    addOutput('  contact    - Contact information');
                    addOutput('  skills     - List my skills');
                    addOutput('  experience - Work experience');
                    addOutput('  clear      - Clear terminal');
                    addOutput('  whoami     - Who am I?');
                    addOutput('  ls         - List sections');
                    addOutput('  cd         - Navigate to section');
                    addOutput('  cat        - Show section content');
                    addOutput('  exit       - Close terminal');
                    break;
                    
                case 'about':
                    addOutput('Engineering & Delivery Manager with 9+ years of experience.');
                    addOutput('Leading cross-functional software and IT Automation & DevOps teams.');
                    addOutput('Specialized in Platform Engineering, CI/CD, Kubernetes, AWS.');
                    break;
                    
                case 'contact':
                    addOutput('Email: darelvc@gmail.com');
                    addOutput('LinkedIn: linkedin.com/in/obloshenkin');
                    addOutput('GitHub: github.com/obloshenkin');
                    addOutput('Location: Warsaw, Poland (GMT+1)');
                    break;
                    
                case 'skills':
                    addOutput('Leadership: Engineering Management, Multiple Teams Leadership, Agile/Scrum');
                    addOutput('DevOps: Kubernetes, AWS, Terraform, CI/CD, Platform Engineering');
                    addOutput('Tools: Jenkins, GitLab CI, ArgoCD, Docker, Ansible, Prometheus');
                    addOutput('Languages: Python, Bash, TypeScript, YAML, SQL');
                    break;
                    
                case 'experience':
                    addOutput('IT Automation Lead / Engineering Manager @ Playtika (2020 - Present)');
                    addOutput('  - Managing 2 teams (15 engineers)');
                    addOutput('  - Built Internal Developer Platform serving 500+ engineers');
                    addOutput('  - Reduced deployment time from 2h to 5-6 minutes');
                    addOutput('');
                    addOutput('Automation Developer @ Playtika (2017 - 2020)');
                    addOutput('System Administrator @ Hostpro UA (2015 - 2017)');
                    break;
                    
                case 'clear':
                    body.innerHTML = '';
                    addOutput('Welcome! Type \'help\' to see available commands.', 'output');
                    break;
                    
                case 'whoami':
                    addOutput('Oleh Bloshenkin');
                    addOutput('Engineering & Delivery Manager');
                    addOutput('DevOps & Platform Engineering Lead');
                    break;
                    
                case 'ls':
                    addOutput('Available sections:');
                    addOutput('  about      - About Me section');
                    addOutput('  experience - Professional Experience');
                    addOutput('  skills     - Skills & Expertise');
                    addOutput('  contact    - Contact Information');
                    break;
                    
                case 'cd':
                    if (args.length === 0) {
                        addOutput('Usage: cd <section>', 'error');
                        addOutput('Available sections: about, experience, skills, contact');
                    } else {
                        const section = args[0];
                        if (['about', 'experience', 'skills', 'contact'].includes(section)) {
                            addOutput(`Navigating to ${section}...`, 'success');
                            setTimeout(() => {
                                document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
                            }, 300);
                        } else {
                            addOutput(`Section '${section}' not found`, 'error');
                        }
                    }
                    break;
                    
                case 'cat':
                    if (args.length === 0) {
                        addOutput('Usage: cat <section>', 'error');
                    } else {
                        const section = args[0];
                        if (section === 'about') {
                            addOutput('Engineering & Delivery Manager with 9+ years of experience...');
                        } else if (section === 'experience') {
                            addOutput('Professional Experience:');
                            addOutput('  - Playtika (2020-Present): IT Automation Lead');
                            addOutput('  - Playtika (2017-2020): Automation Developer');
                            addOutput('  - Hostpro UA (2015-2017): System Administrator');
                        } else {
                            addOutput(`Content for '${section}' section`, 'output');
                        }
                    }
                    break;
                    
                case 'exit':
                    container.classList.remove('active');
                    break;
                    
                case '':
                    // Empty command, do nothing
                    break;
                    
                default:
                    addOutput(`Command not found: ${cmdName}. Type 'help' for available commands.`, 'error');
            }
        };
        
        // Handle input
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = input.value;
                if (cmd.trim()) {
                    executeCommand(cmd);
                }
                input.value = '';
                historyIndex = history.length;
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (historyIndex > 0) {
                    historyIndex--;
                    input.value = history[historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex < history.length - 1) {
                    historyIndex++;
                    input.value = history[historyIndex];
                } else {
                    historyIndex = history.length;
                    input.value = '';
                }
            }
        });
        
        // Focus input when CLI opens
        container.addEventListener('transitionend', () => {
            if (container.classList.contains('active')) {
                input.focus();
            }
        });
    }
};

// Initialize CLI when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CLI.init());
} else {
    CLI.init();
}

