
import React, { Component } from 'react';
import '../styles/square.css';
import '../styles/piece.css';

const pieceNames = {
    p: 'pawn',
    n: 'knight',
    b: 'bishop',
    r: 'rook',
    q: 'queen',
    k: 'king'
};

export default class Square extends Component {
    isWhite() {
        const col = 'abcdefgh'.indexOf(this.props.file) + 1
        const row = this.props.rank
        return row % 2 === 1 ? col%2===0 : col%2===1
    }

    render() {
        return (
            <div className={"square " + ((this.isWhite() ? "white" : "black")) + (this.props.selected ? " selected" : "") + (this.props.threatened ? " threatened" : "")}>
                <div className={"piece" + (this.props.piece ? " " + pieceNames[this.props.piece.type] + "-" + (this.props.piece.color === 'w' ? 'white' : 'black') : "")}/>
            </div>
        );
    }
}
