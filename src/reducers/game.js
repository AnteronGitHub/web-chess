
import { createReducer } from '@reduxjs/toolkit';
import { Chess } from 'chess.js';
import { clickSquare } from '../actions';

const initialState = {
    fen: new Chess().fen(),
    selectedSquare: null
};

export default createReducer(initialState, builder => {
    builder.addCase(clickSquare, (state, action) => {
        const square = action.payload;
        const chess = new Chess(state.fen);

        if (state.selectedSquare === square) {
            state.selectedSquare = null;
            return;
        }

        const targetPiece = chess.get(square);
        if (targetPiece && targetPiece.color === chess.turn()) {
            state.selectedSquare = square;
            return;
        }

        if (!state.selectedSquare) {
            return;
        }

        const move = chess.moves({ square: state.selectedSquare, verbose: true })
            .find(candidate => candidate.to === square);
        if (!move) {
            return;
        }

        chess.move({
            from: state.selectedSquare,
            to: square,
            ...(move.promotion ? { promotion: 'q' } : {})
        });
        state.fen = chess.fen();
        state.selectedSquare = null;
    });
});
