const App = {
    async init() {
        await Sidebar.init();
        const config = await DataLoader.getConfig();
        const horario = await DataLoader.getHorario();

        if (config) this.renderConfig(config);
        if (horario) this.renderHorario(horario);
    },

    renderConfig(config) {
        document.getElementById('page-title').textContent = config.titulo;
        document.title = config.titulo;

        if (config.aviso) {
            document.getElementById('banner-container').innerHTML = `
                <div class="banner">
                    ${config.aviso}
                </div>
            `;
        }

        document.getElementById('data-atualizacao').textContent = config.dataAtualizacao;

        const whatsappContainer = document.getElementById('whatsapp-links');
        if (config.whatsapp) {
            whatsappContainer.innerHTML = config.whatsapp.map(link => `
                <a href="${link.link}" target="_blank" class="menu-item" style="border: 1px solid var(--border-color); border-radius: var(--radius); margin-bottom: 10px; display: inline-flex; width: auto; margin-right: 10px;">
                    <span style="margin-right: 10px;">💬</span> ${link.nome}
                </a>
            `).join('');
        }
    },

    renderHorario(horario) {
        const header = document.getElementById('table-header');
        const body = document.getElementById('table-body');

        // Render Header
        let headerHtml = '<th>Horário / Dia</th>';
        horario.dias.forEach(dia => {
            headerHtml += `<th>${dia}</th>`;
        });
        header.innerHTML = headerHtml;

        // Render Body
        let bodyHtml = '';
        horario.horarios.forEach(hora => {
            bodyHtml += `<tr><td><strong>${hora}</strong></td>`;
            const aulasDaHora = horario.aulas[hora] || [];
            aulasDaHora.forEach(aula => {
                bodyHtml += `<td>${aula}</td>`;
            });
            bodyHtml += '</tr>';
        });
        body.innerHTML = bodyHtml;
    }
};

window.addEventListener('DOMContentLoaded', () => App.init());
