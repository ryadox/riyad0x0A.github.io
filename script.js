document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    const body = document.body;

    // Check local storage or preference
    const currentTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (currentTheme === 'dark' || (!currentTheme && systemPrefersDark)) {
        enableDarkMode();
    }

    themeBtn.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

    function enableDarkMode() {
        body.setAttribute('data-theme', 'dark');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        localStorage.setItem('theme', 'dark');
    }

    function disableDarkMode() {
        body.removeAttribute('data-theme');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
        localStorage.setItem('theme', 'light');
    }

    // Scroll Spy & Nav Highlight
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('.dock-menu li');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(li => {
            li.classList.remove('active');
            if (li.querySelector('a') && li.querySelector('a').getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });
    });

    // ========================================
    // MATERIAL DESKTOP MODE FUNCTIONALITY
    // ========================================

    const modeToggleBtn = document.getElementById('mode-toggle'); // Keep if present, or ignore
    const desktopMode = document.getElementById('desktop-mode');
    const webContent = document.querySelector('nav');
    const webMain = document.querySelector('main');
    // const desktopIcon/webIcon - Removed from old toggle if it doesn't exist, but safe to ignore

    let isDesktopMode = false;

    // Mode Toggle
    function setWebMode() {
        isDesktopMode = false;
        desktopMode.style.display = 'none';
        webContent.style.display = 'block';
        webMain.style.display = 'block';
        if (modeToggleBtn) modeToggleBtn.style.display = 'flex'; // Show old toggle if exists
    }

    function setDesktopMode() {
        isDesktopMode = true;
        desktopMode.style.display = 'block';
        webContent.style.display = 'none';
        webMain.style.display = 'none';
        if (modeToggleBtn) modeToggleBtn.style.display = 'none'; // Hide old toggle in desktop mode
    }

    // Toggle Button Logic (Old Top Right)
    if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', () => {
            // Only switches TO desktop, or toggles if we want.
            // Given the design, the top right toggle is for entering desktop mode.
            setDesktopMode();
        });
    }

    // New Web Toggle Logic (Bottom Right)
    const desktopWebToggle = document.getElementById('desktop-web-toggle');
    if (desktopWebToggle) {
        desktopWebToggle.addEventListener('click', setWebMode);
    }

    // Window Management
    const windowContainer = document.getElementById('window-container');
    let windows = [];
    let zIndexCounter = 100;

    // App Content Templates (Reusing existing content structure)
    const appContent = {
        about: `
            <div style="text-align: center; padding: 40px;">
                <img src="https://ui-avatars.com/api/?name=Riyad+Elb&background=random" alt="Profile" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
                <h2 style="color: #fff; margin-bottom: 10px;">Riyad El Bouchikhi</h2>
                <h3 style="color: rgba(255,255,255,0.7); font-weight: 500;">Cybersecurity Engineering Student</h3>
                <p style="margin-top: 20px; max-width: 600px; margin-left: auto; margin-right: auto; line-height: 1.6; color: #ddd;">
                    Welcome to my desktop environment. I am passionate about securing digital infrastructures and ethical hacking. 
                    Explore the dock apps below to learn more about my journey.
                </p>
                <div style="margin-top: 30px; display: flex; gap: 10px; justify-content: center;">
                     <button onclick="document.querySelector('[data-app=projects]').click()" style="padding: 10px 20px; background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; cursor: pointer; backdrop-filter: blur(5px);">View Projects</button>
                </div>
            </div>
        `,
        projects: `
            <h2 style="color: #fff; margin-bottom: 20px;">My Projects</h2>
            <div style="display: grid; gap: 20px;">
                <div style="padding: 20px; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                    <h3 style="margin-bottom: 10px; color: #fff;">ðŸ” Security Scanner</h3>
                    <p style="color: #ccc;">Automated vulnerability assessment tool for web applications built with Python.</p>
                </div>
                <div style="padding: 20px; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                    <h3 style="margin-bottom: 10px; color: #fff;">ðŸŒ Network Monitor</h3>
                    <p style="color: #ccc;">Real-time network traffic analysis and intrusion detection system.</p>
                </div>
                <div style="padding: 20px; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                    <h3 style="margin-bottom: 10px; color: #fff;">ðŸ›¡ï¸ Encryption Tool</h3>
                    <p style="color: #ccc;">End-to-end encryption utility for secure file transfer.</p>
                </div>
            </div>
        `,
        skills: `
            <h2 style="color: #fff; margin-bottom: 20px;">Technical Skills</h2>
            <div style="display: grid; gap: 15px; color: #ddd;">
                <div>
                    <h3 style="margin-bottom: 10px; color: #fff;">Languages & Scripting</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">Python</span>
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">JavaScript</span>
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">Bash</span>
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">SQL</span>
                    </div>
                </div>
                <div>
                    <h3 style="margin-bottom: 10px; color: #fff;">Security Tools</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">Burp Suite</span>
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">Wireshark</span>
                        <span style="padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 16px; font-weight: 500;">Nmap</span>
                    </div>
                </div>
            </div>
        `,
        terminal: `
            <div style="font-family: 'Courier New', monospace; color: #0f0; background: #000; padding: 10px; height: 100%; border-radius: 8px;">
                <div>$ whoami</div>
                <div style="color: #ccc; margin-bottom: 10px;">riyad0x0a</div>
                <div>$ uname -a</div>
                <div style="color: #ccc; margin-bottom: 10px;">Linux riyad-portfolio 5.10.0-8-amd64 #1 SMP Debian 5.10.46-4 (2021-08-03) x86_64 GNU/Linux</div>
                <div>$ cat status.txt</div>
                <div style="color: #ccc; margin-bottom: 10px;">Current Status: Available for hire.<br>Focus: Web Security, Network Defense.</div>
                <div>$ <span class="blink">_</span></div>
            </div>
        `
    };

    // App Icons Config (Simple color or path references if needed)
    // We used inline SVGs for the dock, but window headers need icons too.
    // We can extract them from the dock items or use a map.

    // Open App from Dock
    const dockItems = document.querySelectorAll('.dock-item');
    dockItems.forEach(item => {
        item.addEventListener('click', () => {
            const appName = item.dataset.app;
            if (appName) {
                openWindow(appName);
            }
        });
    });

    function openWindow(appName) {
        // Check if window already exists
        const existingWindow = windows.find(w => w.appName === appName);
        if (existingWindow) {
            focusWindow(existingWindow.id);
            if (existingWindow.element.classList.contains('minimized')) {
                existingWindow.element.classList.remove('minimized');
            }
            return;
        }

        const windowId = `window-${Date.now()}`;
        const appTitle = appName.charAt(0).toUpperCase() + appName.slice(1);

        const windowEl = document.createElement('div');
        windowEl.className = 'window focused'; // Uses the new .window class from CSS
        windowEl.id = windowId;
        windowEl.style.width = '700px';
        windowEl.style.height = '500px';
        windowEl.style.top = '100px';
        windowEl.style.left = '100px';
        windowEl.style.position = 'absolute';
        windowEl.style.display = 'flex';
        windowEl.style.flexDirection = 'column';
        windowEl.style.zIndex = ++zIndexCounter;

        windowEl.innerHTML = `
            <div class="window-header">
                <div class="window-title">${appTitle}</div>
                <div class="window-controls">
                    <button class="minimize" title="Minimize"></button>
                    <button class="maximize" title="Maximize"></button>
                    <button class="close" title="Close"></button>
                </div>
            </div>
            <div class="window-content" style="flex:1; overflow: auto; padding: 0;">
                <div style="padding: 20px; height: 100%;">
                    ${appContent[appName] || '<div style="padding:20px;">Content loading...</div>'}
                </div>
            </div>
            <!-- Resize handles could be re-added here if strictly needed, omitting for clean glass look for now or adding later -->
        `;

        windowContainer.appendChild(windowEl);

        const windowObj = {
            id: windowId,
            appName: appName,
            element: windowEl,
            isMaximized: false
        };

        windows.push(windowObj);
        setupWindowControls(windowObj);
        setupWindowDrag(windowObj);
        // setupWindowResize(windowObj); // Optional

        windowEl.addEventListener('mousedown', () => focusWindow(windowId));
    }

    function setupWindowControls(windowObj) {
        const minimizeBtn = windowObj.element.querySelector('.minimize');
        const maximizeBtn = windowObj.element.querySelector('.maximize');
        const closeBtn = windowObj.element.querySelector('.close');

        minimizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            windowObj.element.style.display = 'none'; // Simple minimize behavior for now
            // In a real dock, clicking the icon would restore it. 
            // We need to handle that in the dock click handler.
        });

        maximizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (windowObj.isMaximized) {
                windowObj.element.style.width = '700px';
                windowObj.element.style.height = '500px';
                windowObj.element.style.top = '100px';
                windowObj.element.style.left = '100px';
                windowObj.isMaximized = false;
            } else {
                windowObj.element.style.width = '100%';
                windowObj.element.style.height = 'calc(100% - 80px)'; // Leave space for dock
                windowObj.element.style.top = '0';
                windowObj.element.style.left = '0';
                windowObj.isMaximized = true;
            }
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeWindow(windowObj.id);
        });
    }

    function setupWindowDrag(windowObj) {
        const titlebar = windowObj.element.querySelector('.window-header');
        let isDragging = false;
        let startX, startY, startLeft, startTop;

        titlebar.addEventListener('mousedown', (e) => {
            if (windowObj.isMaximized) return;
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            startLeft = windowObj.element.offsetLeft;
            startTop = windowObj.element.offsetTop;
            focusWindow(windowObj.id);
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            windowObj.element.style.left = `${startLeft + dx}px`;
            windowObj.element.style.top = `${startTop + dy}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    function focusWindow(windowId) {
        windows.forEach(w => {
            w.element.style.zIndex = 100;
            w.element.style.borderColor = 'rgba(255,255,255,0.1)';
        });

        const window = windows.find(w => w.id === windowId);
        if (window) {
            window.element.style.zIndex = ++zIndexCounter;
            window.element.style.borderColor = 'rgba(255,255,255,0.3)';
            // Also ensure it's visible (restore from minimize)
            window.element.style.display = 'flex';
        }
    }

    function closeWindow(windowId) {
        const windowIndex = windows.findIndex(w => w.id === windowId);
        if (windowIndex === -1) return;
        const window = windows[windowIndex];
        window.element.remove();
        windows.splice(windowIndex, 1);
    }
});

