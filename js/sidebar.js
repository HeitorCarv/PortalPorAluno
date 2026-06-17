const Sidebar = {
    async init() {
        const materias = await DataLoader.getMaterias();
        if (!materias) return;

        this.render(materias);
        this.setupEventListeners();
        this.highlightActiveItem();
    },

    render(materias) {
        const menuContainer = document.querySelector('.sidebar-menu');
        if (!menuContainer) return;

        // Clear existing menu items except the first ones if needed
        // For simplicity, we assume HTML starts with basic links
        
        let html = `
            <a href="index.html" class="menu-item" data-id="inicio">
                <span style="margin-right: 10px;">🏠</span> Início
            </a>
            <a href="#" class="menu-item">
                <span style="margin-right: 10px;">📅</span> Atividades do dia
            </a>
            <a href="#" class="menu-item">
                <span style="margin-right: 10px;">📢</span> Comunicados
            </a>
            <div style="margin: 10px 20px; height: 1px; background: var(--border-color);"></div>
        `;

        materias.forEach(materia => {
            const hasSubpages = materia.subpaginas && materia.subpaginas.length > 0;
            const chevron = hasSubpages ? `
                <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            ` : '';

            html += `
                <div class="menu-group">
                    <a href="materia.html?id=${materia.id}" class="menu-item subject-link" data-id="${materia.id}">
                        <div class="subject-dot" style="background-color: ${materia.cor}"></div>
                        ${materia.nome}
                        ${chevron}
                    </a>
                    ${hasSubpages ? `
                        <div class="sub-menu" id="sub-menu-${materia.id}">
                            ${materia.subpaginas.map(sub => `
                                <a href="materia.html?id=${materia.id}&pagina=${sub.arquivo}" class="sub-menu-item" data-parent="${materia.id}" data-page="${sub.arquivo}">
                                    ${sub.titulo}
                                </a>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        });

        html += `
            <div style="margin: 10px 20px; height: 1px; background: var(--border-color);"></div>
            <a href="#" class="menu-item">
                <span style="margin-right: 10px;">📘</span> Manual do aluno
            </a>
            <a href="#" class="menu-item">
                <span style="margin-right: 10px;">✨</span> Atividades Opcionais
            </a>
        `;

        menuContainer.innerHTML = html;
    },

    setupEventListeners() {
        const menuGroups = document.querySelectorAll('.menu-group');
        menuGroups.forEach(group => {
            const link = group.querySelector('.subject-link');
            const subMenu = group.querySelector('.sub-menu');
            const chevron = group.querySelector('.chevron');

            if (subMenu) {
                link.addEventListener('click', (e) => {
                    // Only toggle if clicking the chevron or if we want to prevent navigation
                    // Here we navigate, but if it's the current page we might want to just toggle
                    const urlParams = new URLSearchParams(window.location.search);
                    if (urlParams.get('id') === link.dataset.id) {
                        e.preventDefault();
                        subMenu.classList.toggle('open');
                        link.classList.toggle('collapsed');
                    }
                });
            }
        });

        // Mobile toggle
        const toggleBtn = document.getElementById('menu-toggle');
        const sidebar = document.getElementById('sidebar');
        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }
    },

    highlightActiveItem() {
        const urlParams = new URLSearchParams(window.location.search);
        const currentId = urlParams.get('id');
        const currentPage = urlParams.get('pagina');

        if (!currentId) {
            const inicio = document.querySelector('[data-id="inicio"]');
            if (inicio) inicio.classList.add('active');
            return;
        }

        const activeLink = document.querySelector(`.subject-link[data-id="${currentId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
            const subMenu = document.getElementById(`sub-menu-${currentId}`);
            if (subMenu) {
                subMenu.classList.add('open');
                activeLink.classList.remove('collapsed');
            }
        }

        if (currentPage) {
            const activeSub = document.querySelector(`.sub-menu-item[data-page="${currentPage}"][data-parent="${currentId}"]`);
            if (activeSub) activeSub.classList.add('active');
        }
    }
};
