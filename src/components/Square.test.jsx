// SPDX-FileContributor: GitHub Copilot (AI-generated)

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Square from './Square.jsx';

describe('Square', () => {
    it('uses the sprite stylesheet class for each chess piece', () => {
        const pieces = [
            ['p', 'pawn'],
            ['n', 'knight'],
            ['b', 'bishop'],
            ['r', 'rook'],
            ['q', 'queen'],
            ['k', 'king']
        ];

        for (const [type, name] of pieces) {
            for (const [color, side] of [['w', 'white'], ['b', 'black']]) {
                const markup = renderToStaticMarkup(
                    <Square file="a" rank={1} piece={{ type, color }} />
                );

                expect(markup).toContain(`class="piece ${name}-${side}"`);
            }
        }
    });
});
