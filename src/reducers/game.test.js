// SPDX-FileContributor: GitHub Copilot (AI-generated)

import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { clickSquare } from '../actions';
import game from './game';

describe('game reducer', () => {
    it('selects a piece, ignores illegal moves, and applies legal moves', () => {
        let state = game(undefined, { type: 'game/initialize' });

        state = game(state, clickSquare('e2'));
        expect(state.selectedSquare).toBe('e2');

        state = game(state, clickSquare('e5'));
        expect(state.selectedSquare).toBe('e2');
        expect(new Chess(state.fen).get('e5')).toBeUndefined();

        state = game(state, clickSquare('e4'));
        expect(state.selectedSquare).toBeNull();
        expect(new Chess(state.fen).get('e4')).toEqual({ type: 'p', color: 'w' });
        expect(new Chess(state.fen).turn()).toBe('b');
    });

    it('promotes a pawn to a queen', () => {
        let state = { fen: '7k/P7/8/8/8/8/8/7K w - - 0 1', selectedSquare: null };

        state = game(state, clickSquare('a7'));
        state = game(state, clickSquare('a8'));

        expect(new Chess(state.fen).get('a8')).toEqual({ type: 'q', color: 'w' });
    });
});
