# 💻 Portfólio

Portfólio pessoal de Eduarda Fernandes Ercolin, Desenvolvedora Front-end — sobre, habilidades, projetos e contato, sem cadastro e sem build step. Basta abrir o `index.html`.

## Funcionalidades

- Hero com animação de digitação e alternância de tema claro/escuro.
- Habilidades e projetos renderizados dinamicamente a partir de `scripts/data.js`.
- Cards de projeto com modal de detalhes (descrição completa, tecnologias e links para o site/repositório).
- Menu lateral (offcanvas) responsivo para mobile.
- Download do currículo e contato direto por e-mail, WhatsApp, GitHub e LinkedIn.

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem frameworks de build, sem dependências instaladas).
- [Bootstrap 5](https://getbootstrap.com) (via CDN) para grid, modal e menu offcanvas.
- Ícones via [Remix Icon](https://remixicon.com), [Devicon](https://devicon.dev) e [Simple Icons](https://simpleicons.org) (CDN).

## Como rodar

Não há instalação nem build. Para usar localmente:

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (duplo clique).

Alternativamente, sirva a pasta com qualquer servidor estático (opcional, útil para evitar peculiaridades de `file://` em alguns navegadores):

```bash
npx serve .
# ou
python -m http.server 8000
```

## Estrutura

```
portifolio/
├── index.html              Estrutura da página
├── styles/style.css        Tema, layout e responsividade
├── scripts/
│   ├── data.js              Dados de habilidades e projetos
│   ├── render.js             Renderização dos cards e do modal de projeto
│   └── main.js                Interações (menu, scroll, digitação, tema)
└── assets/                  Avatar, favicon, capas de projeto e currículo (PDF)
```

## Licença

Distribuído sob a licença [MIT](LICENSE).
