<h1 align="center">🎮 Game Hub</h1>

<p align="center"><b>Three small browser games in one React app.</b></p>

<p align="center">
  <a href="https://tict-tact-toet.netlify.app"><img src="https://img.shields.io/badge/Play_it_live-7c3aed?style=for-the-badge" alt="Play it live"></a>
  <a href="#-run-it"><img src="https://img.shields.io/badge/Run_it-06b6d4?style=for-the-badge" alt="Run it"></a>
  <a href="#-how-it-works"><img src="https://img.shields.io/badge/How_it_works-ec4899?style=for-the-badge" alt="How it works"></a>
</p>

<p align="center"><img src="docs/games-hub.webp" alt="The Game Hub home page with three games to choose from" width="100%"></p>

## 🕹️ The games

| Tic-Tac-Toe | Mind Game | Memory Game |
|---|---|---|
| <img src="docs/games-tic-tac-toe.webp" alt="A Tic-Tac-Toe game being played"> | <img src="docs/games-mind.webp" alt="The Mind Game guessing the number 68"> | <img src="docs/games-memory.webp" alt="A Memory Game with four pairs found"> |
| Two players on one screen, with editable names and a log of every move. | Think of a number from 1 to 100. The app finds it from your "higher" and "lower" answers. | Find all pairs before the time or the moves run out. Three grid sizes and five themes. |

## 🧠 How it works

- **Tic-Tac-Toe keeps one piece of state: the list of moves.** The board, whose turn it is and the winner are worked out
  from that list on every render, so they can never disagree.
- **The Mind Game is binary search.** Every answer halves the range, so it needs 7 guesses at most.
- **The Memory Game scores speed and accuracy:** `time left × 10 + unused moves × 20`. The time limit grows with the grid.
- **Pages** use React Router, and Framer Motion animates the change between them.

## 🚀 Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Shashi5657/tic-tac-toe.git
cd tic-tac-toe
npm install
npm run dev
```

Then open <http://localhost:5173>.

## 📁 Where things are

| Folder | What is in it |
|---|---|
| `src/pages` | The home page and one page for each game |
| `src/components` | Board, players, move log, header and background |
| `public` | Sounds and pictures |

---

<p align="center">
  More of my work: <a href="https://shashis-portfolio.netlify.app">Portfolio</a> · <a href="https://github.com/Shashi5657/policypadho">PolicyPadho</a>
</p>
