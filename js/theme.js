const Theme = {
    init() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            this.applyTheme(newTheme);
        });

        // Initialize button icon
        this.updateToggleIcon();
    },

    applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        localStorage.setItem('ppa-theme', theme);
        this.updateToggleIcon();
    },

    updateToggleIcon() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;
        
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        themeToggle.innerHTML = isDark ? '☀️' : '🌙';
        themeToggle.title = isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro';
    }
};

// Initialize as soon as possible if we are in a browser environment
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => Theme.init());
}
