(function () {
const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const SIMPLEICONS_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons';

const skills = [
  { name: 'HTML5', icon: `${DEVICON_BASE}/html5/html5-original.svg` },
  { name: 'CSS3', icon: `${DEVICON_BASE}/css3/css3-original.svg` },
  { name: 'JavaScript', icon: `${DEVICON_BASE}/javascript/javascript-original.svg` },
  { name: 'React', icon: `${DEVICON_BASE}/react/react-original.svg` },
  { name: 'Tailwind CSS', icon: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg` },
  { name: 'Bootstrap', icon: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg` },
  { name: 'Git', icon: `${DEVICON_BASE}/git/git-original.svg` },
  { name: 'MySQL', icon: `${DEVICON_BASE}/mysql/mysql-original.svg` },
  { name: 'PostgreSQL', icon: `${DEVICON_BASE}/postgresql/postgresql-original.svg` },
  { name: 'WordPress', icon: `${DEVICON_BASE}/wordpress/wordpress-plain.svg`, badgeBg: true },
  { name: 'Power BI', icon: `${SIMPLEICONS_BASE}/powerbi.svg`, badgeBg: true },
  { name: 'Photoshop', icon: `${DEVICON_BASE}/photoshop/photoshop-plain.svg`, badgeBg: true },
  { name: 'CorelDRAW', icon: `${SIMPLEICONS_BASE}/coreldraw.svg`, badgeBg: true },
];

const projects = [
  {
    id: 1,
    title: 'Clima Tempo',
    tagline: 'Previsão do tempo em tempo real',
    description: `Site para consultar o clima atual e a previsão dos próximos dias de qualquer cidade do mundo — sem cadastro, sem chave de API e sem etapa de build.<br><br>
      Principais funcionalidades:<br>
      • Busca por nome da cidade, com geocodificação automática<br>
      • Detecção da localização atual via geolocalização do navegador<br>
      • Temperatura, descrição, vento e umidade em tempo real<br>
      • Previsão para os próximos dias, com ícones e temperaturas máxima/mínima<br>
      • Totalmente responsivo (mobile e desktop)`,
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Open-Meteo API'],
    image: 'assets/projects/clima-tempo.png',
    site: 'https://clima-tempo-drab.vercel.app/',
    repo: 'https://github.com/heyeduarda/clima-tempo',
  },
  {
    id: 2,
    title: 'Gerador de QR Code',
    tagline: 'QR Codes personalizados em tempo real',
    description: `Site para criar QR Codes personalizados a partir de qualquer texto ou link — sem cadastro, sem backend e sem etapa de build.<br><br>
      Principais funcionalidades:<br>
      • Geração em tempo real conforme a digitação<br>
      • Tamanho ajustável de 120px a 400px<br>
      • Cor do QR Code e cor de fundo personalizáveis<br>
      • Nível de correção de erro configurável (L, M, Q, H)<br>
      • Download do QR Code como imagem PNG e cópia direta para a área de transferência`,
    tech: ['HTML5', 'CSS3', 'JavaScript', 'qrcodejs'],
    image: 'assets/projects/qrcode-cover.svg',
    site: 'https://gerador-qrcode-equal-tech.vercel.app/',
    repo: 'https://github.com/heyeduarda/gerador-qrcode',
  },
];

window.PortfolioData = { skills, projects };
})();
