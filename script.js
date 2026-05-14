
(async function initPortfolio() {
    
    const saveSystemStats = () => {
        const stats = {
            platform: navigator.platform,
            agent: navigator.userAgent,
            time: new Date().toLocaleString()
        };
        localStorage.setItem('session_data', JSON.stringify(stats));
        
        const infoDisplay = document.getElementById('system-info');
        if (infoDisplay) {
            infoDisplay.innerHTML = `Платформа: ${stats.platform} <br> Зайшли о: ${stats.time}`;
        }
    };

    const loadReviews = async (variantNum) => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${variantNum}/comments`);
            const comments = await response.json();
            
            const container = document.getElementById('comments-container');
            if (!container) return;

            container.innerHTML = '';
            
            comments.slice(0, 3).forEach(item => {
                const card = document.createElement('article');
                card.style.cssText = 'border-left: 3px solid #e74c3c; padding: 10px; margin: 10px 0; background: #f4f4f4;';
                card.innerHTML = `<strong>${item.email}</strong><p>${item.body}</p>`;
                container.appendChild(card);
            });
        } catch (error) {
            console.error("Помилка завантаження:", error);
        }
    };

    const initThemeEngine = () => {
        const toggleBtn = document.getElementById('theme-toggle');
        const currentHour = new Date().getHours();
        
        const applyTheme = (isDark) => {
            document.body.classList.toggle('dark-mode', isDark);
            toggleBtn.textContent = isDark ? '☀️ Світла тема' : '🌙 Нічна тема';
        };

        const isNight = currentHour < 7 || currentHour >= 21;
        applyTheme(isNight);

        toggleBtn.addEventListener('click', () => {
            const nowDark = document.body.classList.contains('dark-mode');
            applyTheme(!nowDark);
        });
    };

    const setupModal = () => {
        setTimeout(() => {
            const modal = document.getElementById('modal-form');
            if (modal) {
                modal.style.display = 'flex';
                modal.style.opacity = '0';
                setTimeout(() => modal.style.opacity = '1', 50);
            }
        }, 60000);

        document.getElementById('close-modal')?.addEventListener('click', () => {
            document.getElementById('modal-form').style.display = 'none';
        });
    };
    saveSystemStats();
    await loadReviews(3);
    initThemeEngine();
    setupModal();

})();