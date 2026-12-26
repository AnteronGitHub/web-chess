
import React from 'react';
import Square from './Square.jsx'
import '../styles/board.css'

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = [1, 2, 3, 4, 5, 6, 7, 8];

function getPiece(board, f, r) {
    return board[8 - r][files.indexOf(f)];
}

export default function Board(props) {
    return (
        <table className="chess-board">
        <tbody>
            {ranks.slice().reverse().map(r => 
                <tr key={"tr" + r.toString()}>
                    {files.map(f =>
                    <td key={"td"+f+r.toString()} onClick={() => props.handleClick(f+r)}>
                        <Square key={f+r.toString()}
                            file={f} 
                            rank={r} 
                            piece={getPiece(props.squares, f, r)}
                            selected={props.selected === f+r}
                            threatened={props.threatenedSquares.includes(f+r)} />
                    </td>)}
                </tr>)}
        </tbody>
        </table>
    );
}
