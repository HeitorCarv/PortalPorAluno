# Portal por Aluno (PPA)

Um painel pessoal de estudante do ensino médio brasileiro, feito em HTML, CSS e JavaScript puro. Projetado para ser leve, mobile-first e 100% dirigido por dados via JSON.

## Como abrir localmente

Como o site utiliza `fetch()` para carregar arquivos JSON, ele não funcionará se você abrir o arquivo `index.html` diretamente no navegador devido a restrições de segurança (CORS). Você precisa de um servidor local:

1.  **VS Code:** Use a extensão "Live Server".
2.  **Python:** No terminal, dentro da pasta `ppa`, execute:
    ```bash
    python3 -m http.server
    ```
    Depois abra `http://localhost:8000`.
3.  **Node.js:** Use o pacote `serve`:
    ```bash
    npx serve .
    ```

## Estrutura de Dados

Toda a configuração e conteúdo do site estão na pasta `/data`.

### 1. Configurações Gerais (`data/config.json`)
Altere o título do portal, a mensagem de aviso no topo, a data de atualização e os links de grupos de WhatsApp.

### 2. Horário de Aula (`data/horario.json`)
Define os horários e as matérias de cada dia. A tabela na página inicial é gerada automaticamente a partir deste arquivo.

### 3. Matérias e Sidebar (`data/materias.json`)
Lista todas as matérias que aparecem no menu lateral.
- `id`: Deve ser o mesmo nome do arquivo em `data/conteudo/`.
- `nome`: Nome exibido na interface.
- `cor`: Cor da bolinha na sidebar.
- `subpaginas`: Lista de subpáginas (ex: "Resumo", "Estudos"). O campo `arquivo` deve corresponder a uma chave dentro do JSON de conteúdo da matéria.

### 4. Conteúdo das Matérias (`data/conteudo/`)
Cada matéria tem seu próprio arquivo JSON.
- O campo `paginas` contém objetos onde a chave é o ID da página (ex: `index`, `tab24`).
- `conteudoHtml`: Você pode usar tags HTML básicas como `<p>`, `<strong>`, `<ul>`, `<li>` para formatar o texto.

## Como Adicionar uma Nova Matéria

1.  Crie um novo arquivo em `data/conteudo/nome-da-materia.json` seguindo o modelo dos outros.
2.  Adicione a matéria ao arquivo `data/materias.json`.
3.  Pronto! Ela aparecerá automaticamente na sidebar.

## Hospedagem

Este site está pronto para ser hospedado no **GitHub Pages**. Basta fazer o upload da pasta para um repositório e ativar o Pages nas configurações.
# PortalPorAluno
