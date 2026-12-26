
# Penguin Chess

A browser-based chess board built with React, Redux Toolkit, and chess.js. Select a piece to see its legal destinations, then select a highlighted square to move. The app reports turns, check, and checkmate.

## Requirements

- Node.js 22.12 or newer in a supported LTS release
- npm (included with Node.js)
- A modern evergreen browser with JavaScript enabled

## Set up locally

Clone the repository and install the locked dependencies:

```sh
git clone https://github.com/AnteronGitHub/web-chess.git
cd web-chess
npm ci
```

Start the development server:

```sh
npm run dev
```

Open the local URL printed by Vite (normally <http://localhost:5173>). The development server supports hot module replacement; save a source file to see the page update.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm start` | Alias for `npm run dev` |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally after building |

To check a production build locally:

```sh
npm run build
npm run preview
```

Use the preview URL printed by Vite. The preview server is for checking the built output, not a production hosting server.

## Project structure

- `src/main.jsx` mounts the React application and Redux store.
- `src/actions.js` and `src/reducers/game.js` define game actions and state transitions. The Redux state stores the chess position as FEN and the currently selected square.
- `src/containers/GameContainer.js` derives the board, turn status, move history, and legal destinations from chess.js.
- `src/components/` contains the game view, board, and square components.
- `src/styles/` contains the board and piece styles and sprite sheets.
- `public/` contains static assets copied into the production build.
- `doc/uml/` contains the original class diagram.

There is no backend or database; the game runs entirely in the browser. A new page load starts a new game.

## Troubleshooting

- **Unsupported Node.js version:** run `node --version` and install a supported Node.js LTS release (22.12 or newer), then rerun `npm ci`.
- **Port 5173 is busy:** Vite will report the next available local URL; open that URL instead.
- **Dependencies seem inconsistent:** run `npm ci` to reinstall exactly the versions recorded in `package-lock.json`.
- **Tests or build fail after changing dependencies:** check the Node.js version first, then review the full error output from `npm test` or `npm run build`.

## Credits

- Chess-piece sprites: [Tux Chess Pieces](https://opengameart.org/content/tux-chess-pieces)
- Original class diagram created with [Lucidchart](https://www.lucidchart.com/)
