const DataLoader = {
    async fetchJSON(path) {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error(`Could not fetch data from ${path}:`, error);
            return null;
        }
    },

    async getConfig() {
        return await this.fetchJSON('data/config.json');
    },

    async getMaterias() {
        return await this.fetchJSON('data/materias.json');
    },

    async getHorario() {
        return await this.fetchJSON('data/horario.json');
    },

    async getConteudo(materiaId) {
        return await this.fetchJSON(`data/conteudo/${materiaId}.json`);
    }
};
