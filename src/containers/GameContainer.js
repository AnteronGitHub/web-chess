
import { connect } from 'react-redux';
import { Chess } from 'chess.js';
import {clickSquare} from '../actions';
import Game from '../components/Game';

const mapStateToProps = state => {
    const chess = new Chess(state.fen);
    return {
        status: {
            isCheckmate: chess.isCheckmate(),
            isCheck: chess.isCheck(),
            board: chess.board()
        },
        selected: state.selectedSquare,
        threatenedSquares: state.selectedSquare
            ? chess.moves({ square: state.selectedSquare, verbose: true }).map(move => move.to)
            : [],
        history: chess.history()
    };
};

const mapDispatchToProps = dispatch => {
    return {
        handleClick: square => {
            dispatch(clickSquare(square));
        }
    };
};

export default connect(
    mapStateToProps,
    mapDispatchToProps
) (Game);
