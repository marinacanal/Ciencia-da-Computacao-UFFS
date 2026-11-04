const deck = [
  { name: 'O Louco', meaning: 'O Louco celebra o começo, a coragem de seguir para além do conhecido e confiar no caminho que ainda não foi desenhado.', motif: 'star' },
  { name: 'O Mago', meaning: 'O Mago é a vontade de agir, a materialização de ideias e a capacidade de transformar intenção em realidade com foco e talento.', motif: 'wand' },
  { name: 'A Sacerdotisa', meaning: 'A Sacerdotisa guarda a intuição, o silêncio e a sabedoria interior que surgem quando escutamos o que o coração já sabe.', motif: 'moon' },
  { name: 'A Imperatriz', meaning: 'A Imperatriz encarna a criação, a fertilidade do espírito e a arte de nutrir o que cresce com gentileza e abundância.', motif: 'crown' },
  { name: 'O Imperador', meaning: 'O Imperador representa estrutura, disciplina e a força de construir bases sólidas para que sonhos se mantenham firmes.', motif: 'shield' },
  { name: 'O Hierofante', meaning: 'O Hierofante simboliza a tradição, a orientação e o valor de aprender com os ensinamentos que sustentam a comunidade.', motif: 'temple' },
  { name: 'Os Enamorados', meaning: 'Os Enamorados falam da escolha consciente, do amor que exige presença e da coragem de seguir por caminhos que ressoam no coração.', motif: 'heart' },
  { name: 'O Carro', meaning: 'O Carro mostra determinação, direção e a energia necessária para avançar sem perder o foco no propósito maior.', motif: 'wheel' },
  { name: 'Força', meaning: 'Força revela a ternura que sustenta a disciplina, mostrando que a verdadeira bravura é a que atua com calma e compaixão.', motif: 'lion' },
  { name: 'O Eremita', meaning: 'O Eremita convida à contemplação, ao recolhimento e à busca de clareza em meio ao ruído da vida cotidiana.', motif: 'lantern' },
  { name: 'A Roda da Fortuna', meaning: 'A Roda da Fortuna lembra que ciclos mudam, e que o que chega pode ser tanto desafio quanto oportunidade de renovação.', motif: 'wheel' },
  { name: 'Justiça', meaning: 'Justiça pede equilíbrio, honestidade e responsabilidade: a verdade é mais clara quando as escolhas são levadas com consciência.', motif: 'scale' },
  { name: 'O Enforcado', meaning: 'O Enforcado fala da pausa necessária, do olhar de fora que revela o que só é entendido quando se deixa de controlar tudo.', motif: 'suspension' },
  { name: 'Morte', meaning: 'Morte significa transformação radical, o fim de um ciclo para abrir espaço ao que nasce em seguida.', motif: 'reaper' },
  { name: 'Temperança', meaning: 'Temperança ensina a harmonização, a cura gradual e o cuidado em misturar forças para alcançar paz interior.', motif: 'vial' },
  { name: 'O Diabo', meaning: 'O Diabo aponta para amarras, vícios e padrões que parecem sedutores, mas que cercam a liberdade de quem se recusa a olhar para si.', motif: 'horns' },
  { name: 'A Torre', meaning: 'A Torre traz o impacto da ruptura, a revelação de verdades ocultas e o começo de uma reconstrução mais verdadeira.', motif: 'tower' },
  { name: 'A Estrela', meaning: 'A Estrela oferece esperança, inspiração e a confiança de que a luz retorna mesmo após tempos de escuro.', motif: 'star' },
  { name: 'A Lua', meaning: 'A Lua fala do mistério, dos sonhos e da necessidade de escutar os sinais que não são óbvios à primeira vista.', motif: 'moon' },
  { name: 'O Sol', meaning: 'O Sol irradia alegria, clareza e o brilho da vida que se reconhece com plenitude e confiança.', motif: 'sun' },
  { name: 'Juízo', meaning: 'Juízo lembra o chamado para despertar, avaliar o que foi vivido e responder com coragem ao próximo passo.', motif: 'horn' },
  { name: 'O Mundo', meaning: 'O Mundo celebra a conclusão, a realização e o sentimento de plenitude de quem entende que o ciclo encontrou seu sentido.', motif: 'halo' }
];

const game = document.querySelector('#game');
const cardsContainer = document.querySelector('#cards');
const detailPanel = document.querySelector('#card-detail');
const backButton = document.querySelector('#back-button');

let currentCards = [];
let selectedCard = null;

function drawRandomCards() {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

function makeConstellation(index) {
  const starPatterns = [
    ['18% 26%', '68% 24%', '36% 62%', '82% 68%'],
    ['22% 38%', '58% 18%', '70% 58%', '34% 74%'],
    ['20% 30%', '38% 42%', '58% 62%', '76% 22%'],
    ['26% 16%', '66% 28%', '48% 68%', '84% 46%'],
    ['12% 52%', '34% 24%', '72% 30%', '82% 78%'],
    ['20% 64%', '48% 18%', '62% 73%', '85% 36%']
  ];

  const pattern = starPatterns[index % starPatterns.length];
  return `--star-1:${pattern[0]}; --star-2:${pattern[1]}; --star-3:${pattern[2]}; --star-4:${pattern[3]};`;
}

function makeCardArt(card) {
  const pixelGlyph = (kind, color) => {
    const stroke = `stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

    switch (kind) {
      case 'star':
        return `
          <g fill="${color}">
            <path d="M0 -26 L7 -7 L26 -7 L10 6 L16 24 L0 14 L-16 24 L-10 6 L-26 -7 L-7 -7 Z"/>
          </g>
        `;
      case 'wand':
        return `
          <g>
            <rect x="-5" y="-24" width="10" height="42" fill="${color}"/>
            <circle cx="0" cy="-30" r="8" fill="${color}"/>
            <path d="M-18 16 L18 16" ${stroke}/>
          </g>
        `;
      case 'moon':
        return `
          <g>
            <circle cx="-8" cy="0" r="16" fill="${color}"/>
            <circle cx="8" cy="0" r="16" fill="#f5f4f2"/>
          </g>
        `;
      case 'crown':
        return `
          <g fill="${color}">
            <path d="M-24 18 L-16 -8 L-6 8 L0 -18 L6 8 L16 -8 L24 18 Z"/>
            <rect x="-16" y="18" width="32" height="6"/>
          </g>
        `;
      case 'shield':
        return `
          <g>
            <path d="M0 -24 L20 0 L0 24 L-20 0 Z" fill="${color}"/>
            <path d="M0 -12 L10 0 L0 12 L-10 0 Z" fill="#f5f4f2"/>
          </g>
        `;
      case 'temple':
        return `
          <g>
            <rect x="-20" y="-12" width="40" height="8" fill="${color}"/>
            <rect x="-16" y="-4" width="32" height="20" fill="${color}"/>
            <path d="M-8 18 L-8 30 L8 30 L8 18" ${stroke}/>
          </g>
        `;
      case 'heart':
        return `
          <g fill="${color}">
            <path d="M0 -16 C 14 -30, 30 -20, 30 0 C 30 16, 14 28, 0 38 C -14 28, -30 16, -30 0 C -30 -20, -14 -30, 0 -16 Z"/>
          </g>
        `;
      case 'wheel':
        return `
          <g>
            <circle cx="0" cy="0" r="18" fill="${color}"/>
            <circle cx="0" cy="0" r="7" fill="#f5f4f2"/>
            <path d="M0 -28 L0 28 M-28 0 L28 0 M-20 -20 L20 20 M20 -20 L-20 20" stroke="#f5f4f2" stroke-width="4" fill="none"/>
          </g>
        `;
      case 'lion':
        return `
          <g fill="${color}">
            <path d="M-22 10 L-8 -20 L0 0 L8 -20 L22 10 L12 22 L0 30 L-12 22 Z"/>
          </g>
        `;
      case 'lantern':
        return `
          <g>
            <path d="M0 -20 L18 0 L0 20 L-18 0 Z" fill="${color}"/>
            <rect x="-5" y="0" width="10" height="18" fill="#f5f4f2"/>
            <path d="M-12 20 L12 20" ${stroke}/>
          </g>
        `;
      case 'scale':
        return `
          <g>
            <rect x="-20" y="-12" width="40" height="6" fill="${color}"/>
            <path d="M0 -12 L0 18" ${stroke}/>
            <path d="M-20 18 L20 18" ${stroke}/>
            <path d="M-10 18 L-4 28 L4 28 L10 18" ${stroke}/>
          </g>
        `;
      case 'suspension':
        return `
          <g>
            <path d="M0 -20 L0 22" ${stroke}/>
            <circle cx="0" cy="0" r="14" fill="${color}"/>
          </g>
        `;
      case 'reaper':
        return `
          <g>
            <path d="M-20 12 L0 -18 L20 12" ${stroke}/>
            <path d="M-10 14 L0 28 L10 14" ${stroke}/>
          </g>
        `;
      case 'vial':
        return `
          <g>
            <path d="M0 -18 L18 0 L0 18 L-18 0 Z" fill="${color}"/>
            <rect x="-7" y="0" width="14" height="18" fill="#f5f4f2"/>
          </g>
        `;
      case 'horns':
        return `
          <g fill="${color}">
            <path d="M-20 16 C -28 0, -26 -16, -8 -22 L-2 -8 L0 0 L2 -8 L8 -22 C 26 -16, 28 0, 20 16 Z"/>
          </g>
        `;
      case 'tower':
        return `
          <g>
            <rect x="-14" y="-20" width="28" height="30" fill="${color}"/>
            <path d="M-8 12 L8 12" stroke="#f5f4f2" stroke-width="6" stroke-linecap="round" fill="none"/>
            <path d="M0 -20 L0 -32" ${stroke}/>
          </g>
        `;
      case 'sun':
        return `
          <g>
            <circle cx="0" cy="0" r="18" fill="${color}"/>
            <path d="M0 -30 L0 30 M-30 0 L30 0 M-22 -22 L22 22 M22 -22 L-22 22" stroke="#f5f4f2" stroke-width="4" fill="none"/>
          </g>
        `;
      case 'horn':
        return `
          <g fill="${color}">
            <path d="M-16 18 C -24 0, -22 -18, -6 -24 L-2 -8 L2 -8 L6 -24 C 22 -18, 24 0, 16 18 Z"/>
          </g>
        `;
      case 'halo':
        return `
          <g>
            <circle cx="0" cy="0" r="18" fill="${color}"/>
            <circle cx="0" cy="0" r="7" fill="#f5f4f2"/>
          </g>
        `;
      default:
        return `
          <g fill="${color}">
            <path d="M0 -22 L7 -7 L22 -7 L10 4 L16 20 L0 11 L-16 20 L-10 4 L-22 -7 L-7 -7 Z"/>
          </g>
        `;
    }
  };

  const styles = {
    star: { bgA: '#f7f4f1', bgB: '#d6d4dd', accent: '#d7b75a', symbol: 'star', symbolColor: '#d5a93b' },
    wand: { bgA: '#f7f4f2', bgB: '#d9d5de', accent: '#cab76d', symbol: 'wand', symbolColor: '#caa845' },
    moon: { bgA: '#f0f1f8', bgB: '#d9d5e2', accent: '#b9b6d5', symbol: 'moon', symbolColor: '#8c8bb1' },
    crown: { bgA: '#f7f3f0', bgB: '#d7d0d8', accent: '#cda75c', symbol: 'crown', symbolColor: '#b98d3f' },
    shield: { bgA: '#f8f3f2', bgB: '#ddd8df', accent: '#c4baae', symbol: 'shield', symbolColor: '#9d967f' },
    temple: { bgA: '#f4f4fa', bgB: '#dfe0e7', accent: '#c4b99a', symbol: 'temple', symbolColor: '#a89062' },
    heart: { bgA: '#faf0f1', bgB: '#e3d6d9', accent: '#d28690', symbol: 'heart', symbolColor: '#b94957' },
    wheel: { bgA: '#f8f3ed', bgB: '#e1e3dd', accent: '#d0bc63', symbol: 'wheel', symbolColor: '#ba9a3d' },
    lion: { bgA: '#f9f2ea', bgB: '#e6decc', accent: '#c59d64', symbol: 'lion', symbolColor: '#a76f2f' },
    lantern: { bgA: '#f8f5ef', bgB: '#e0e3d8', accent: '#d2b35b', symbol: 'lantern', symbolColor: '#b58e2d' },
    scale: { bgA: '#f5f1fb', bgB: '#e3e0ea', accent: '#c3b694', symbol: 'scale', symbolColor: '#a38f5c' },
    suspension: { bgA: '#f4f0f9', bgB: '#e1dfe9', accent: '#c1afd8', symbol: 'suspension', symbolColor: '#9a84b4' },
    reaper: { bgA: '#f6f1f0', bgB: '#e0e2ea', accent: '#c7b2a2', symbol: 'reaper', symbolColor: '#9d7b66' },
    vial: { bgA: '#eef5fb', bgB: '#dbe3ec', accent: '#82afc5', symbol: 'vial', symbolColor: '#688fa7' },
    horns: { bgA: '#f8f1ec', bgB: '#e2d8d4', accent: '#c99574', symbol: 'horns', symbolColor: '#a1683a' },
    tower: { bgA: '#f4f4f1', bgB: '#e2e4d8', accent: '#c5b180', symbol: 'tower', symbolColor: '#9d8251' },
    sun: { bgA: '#fff7d8', bgB: '#f1e8b6', accent: '#edb237', symbol: 'sun', symbolColor: '#d29419' },
    horn: { bgA: '#f8f2f1', bgB: '#e5d8d8', accent: '#d08f8c', symbol: 'horn', symbolColor: '#ae5d5a' },
    halo: { bgA: '#eff3ff', bgB: '#e0e5f4', accent: '#c6c38d', symbol: 'halo', symbolColor: '#9a9b65' },
  };

  const makeSymbolCard = ({ bgA, bgB, accent, symbol, symbolColor = '#d7b75a' }) => `
    <svg viewBox="0 0 180 200" aria-hidden="true" shape-rendering="crispEdges">
      <defs>
        <linearGradient id="bg-${card.motif || 'card'}" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="${bgA}"/>
          <stop offset="100%" stop-color="${bgB}"/>
        </linearGradient>
      </defs>

      <rect width="180" height="200" fill="url(#bg-${card.motif || 'card'})"/>

      <g fill="rgba(18,18,18,0.2)">
        <circle cx="28" cy="24" r="2.6"/>
        <circle cx="64" cy="18" r="2.3"/>
        <circle cx="124" cy="24" r="2.5"/>
        <circle cx="148" cy="52" r="2.3"/>
        <circle cx="36" cy="90" r="2.2"/>
        <circle cx="138" cy="82" r="2.4"/>
        <circle cx="74" cy="110" r="2.3"/>
      </g>

      <g transform="translate(90 92)">
        ${pixelGlyph(symbol, symbolColor)}
      </g>

      <g fill="rgba(18,18,18,0.72)">
        <rect x="26" y="154" width="128" height="20" rx="10"/>
      </g>
      <g fill="${accent}" opacity="0.96">
        <path d="M56 160 L90 146 L124 160 L90 168 Z"/>
      </g>
    </svg>
  `;

  const palette = styles[card.motif] ?? styles.star;
  return makeSymbolCard(palette);
}
function renderCards() {
  cardsContainer.innerHTML = currentCards
    .map((card, index) => {
      const isSelected = selectedCard && selectedCard.name === card.name;
      const isFlipped = !!selectedCard && isSelected;
      const constellation = makeConstellation(index);
      return `
        <button
          class="card ${isSelected ? 'selected' : ''} ${isFlipped ? 'flipped' : ''}"
          type="button"
          aria-label="Escolher carta ${card.name}"
          data-card-name="${card.name}"
          style="--rotation:${-16 + index * 16}deg; ${constellation};"
        >
          <div class="card-inner">
            <div class="card-face card-back" aria-hidden="true"></div>
            <div class="card-face card-front">
              <div class="card-shell">
                <div class="card-header">
                  <span>✦</span>
                  <span class="corner-star">✦</span>
                </div>
                <div class="card-illustration">${makeCardArt(card)}</div>
                <div class="card-name">${card.name}</div>
              </div>
            </div>
          </div>
        </button>
      `;
    })
    .join('');

  cardsContainer.querySelectorAll('.card').forEach((cardElement) => {
    cardElement.addEventListener('click', () => {
      if (!detailPanel.classList.contains('hidden')) return;

      const cardName = cardElement.dataset.cardName;
      selectedCard = currentCards.find((card) => card.name === cardName) ?? null;
      game.classList.add('darkened');
      renderCards();
      renderDetail();
    });
  });
}

function renderDetail() {
  if (!selectedCard) {
    detailPanel.classList.add('hidden');
    detailPanel.innerHTML = '';
    return;
  }

  detailPanel.innerHTML = `
    <button id="back-button" class="back-button" type="button" aria-label="Fechar">×</button>
    <h2>${selectedCard.name}</h2>
    <p>${selectedCard.meaning}</p>
  `;
  detailPanel.classList.remove('hidden');

  const closeButton = detailPanel.querySelector('#back-button');
  if (closeButton) {
    closeButton.classList.remove('hidden');
    closeButton.addEventListener('click', resetRound);
  }
}

function resetRound() {
  currentCards = drawRandomCards();
  selectedCard = null;
  game.classList.remove('darkened');
  detailPanel.classList.add('hidden');
  detailPanel.innerHTML = '';

  const closeButton = detailPanel.querySelector('#back-button');
  if (closeButton) {
    closeButton.classList.add('hidden');
  }

  renderCards();
}

if (backButton) {
  backButton.addEventListener('click', resetRound);
}

resetRound();
