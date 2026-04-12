# 🚧 RiseUp — Sistema de Visualização de Irregularidades Viárias

> Porto Digital · Case 56 · Squad 6 Avanade

## 📋 Sobre o Projeto

Aplicação web front-end para visualização e organização de irregularidades viárias (buracos, sinalização, alagamentos, calçadas) em Recife, com mapa interativo, filtros, dashboard de indicadores e lista de ocorrências.

---

## 👥 Time

| Função | Responsável | Componente/Arquivo |
|---|---|---|
| Gestor / Setup | Vinicius | Configuração geral, `App.jsx`, `main.jsx` |
| Dev Mapa | Timóteo | `src/components/Map/` |
| Dev Filtros | Taywan | `src/components/Filters/` |
| Dev Dashboard | Rodrigo | `src/components/Dashboard/` |
| Dev Lista | Wictor | `src/components/OccurrenceList/` |
| Dev API/Mock | Renata | `src/services/`, `src/context/` |
| UX/UI + CSS | Victoria | `src/styles/`, CSS modules de cada componente |

---

## 🗂️ Estrutura de Pastas

```
riseup/
├── public/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── Dashboard/       → Rodrigo (DashboardPanel.jsx)
│   │   ├── Filters/         → Taywan (FilterBar.jsx)
│   │   ├── Map/             → Timóteo (MapView.jsx)
│   │   ├── OccurrenceList/  → Wictor (OccurrenceList.jsx)
│   │   └── UI/              → Componentes reutilizáveis (botões, badges etc.)
│   ├── context/
│   │   └── OccurrenceContext.jsx  → Renata (estado global)
│   ├── hooks/               → Custom hooks extras
│   ├── pages/
│   │   └── Dashboard.jsx    → Página principal
│   ├── services/
│   │   ├── occurrences.json → Mock de dados (15 ocorrências em Recife)
│   │   └── useOccurrences.js → Hook de busca dos dados
│   ├── styles/
│   │   └── global.css       → Variáveis CSS e reset global
│   ├── utils/               → Funções utilitárias
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/riseup.git
cd riseup

# 2. Instale as dependências
npm install

# 3. Rode o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

### Outros comandos

```bash
npm run build    # Build de produção
npm run preview  # Preview do build
npm run lint     # Verificar erros de código
```

---

## 📦 Dependências Principais

| Pacote | Versão | Uso |
|---|---|---|
| react | 18.2 | Framework principal |
| react-dom | 18.2 | Renderização |
| react-router-dom | 6.x | Navegação entre páginas |
| react-leaflet | 4.x | Mapa interativo |
| leaflet | 1.9 | Biblioteca base de mapas |
| axios | 1.x | Requisições HTTP (para API real futuramente) |
| vite | 5.x | Build tool / Dev server |

---

## 🗺️ Dados Mock

O arquivo `src/services/occurrences.json` contém **15 ocorrências simuladas** em Recife com:
- **id** — identificador único
- **tipo** — `buraco` | `sinalizacao` | `alagamento` | `calcada`
- **severidade** — `alta` | `media` | `baixa`
- **lat / lng** — coordenadas geográficas
- **endereco** — endereço legível
- **descricao** — descrição da ocorrência
- **data** — data de registro

### Para conectar uma API real
Edite `src/services/useOccurrences.js` e substitua a linha de mock por:
```js
const res = await axios.get('https://sua-api.com/occurrences')
setOccurrences(res.data)
```

---

## 🔗 Fluxo de Dados

```
occurrences.json
      ↓
useOccurrences.js  (busca os dados)
      ↓
OccurrenceContext.jsx  (estado global: filtros, ordenação, seleção)
      ↓
┌─────────────────────────────────────┐
│  FilterBar  →  filtra e ordena      │
│  MapView    →  pinos no mapa        │
│  Dashboard  →  indicadores          │
│  OccurrenceList → lista clicável    │
└─────────────────────────────────────┘
```

---

## 📅 Cronograma de Sprints

| Sprint | Período | Tarefas |
|---|---|---|
| 1 — Base | 10/04 – 13/04 | Setup (Vinicius), Mock (Renata), Figma (Victoria) |
| 2 — Componentes | 14/04 – 17/04 | Mapa (Timóteo), Filtros (Taywan), Dashboard (Rodrigo), Lista (Wictor) |
| 3 — Integração | 18/04 – 21/04 | Popup (Timóteo), Responsividade (Victoria), Estado global (Renata) |

---

## 🤝 Colaborações Importantes

- **Taywan + Timóteo**: filtros devem atualizar os pins do mapa
- **Rodrigo + Taywan**: indicadores do dashboard refletem os filtros
- **Wictor + Timóteo**: clicar na lista destaca o pin e vice-versa
- **Renata**: estado global via `OccurrenceContext` elimina prop drilling

---

*RiseUp · Porto Digital · 2026*
