import { SudokuBoard } from '../models/sudoku.model';

export class SudokuGenerator {

    static isValid(
        board: SudokuBoard,
        row: number,
        col: number,
        num: number
    ): boolean {

        for (let i = 0; i < 9; i++) {
            if (board[row][i] === num) {
                return false;
            }
        }

        for (let i = 0; i < 9; i++) {
            if (board[i][col] === num) {
                return false;
            }
        }

        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (
                    board[startRow + i][startCol + j] === num
                ) {
                    return false;
                }
            }
        }

        return true;
    }


    static generateBoard(): SudokuBoard {
        const board: SudokuBoard = Array.from(
            { length: 9 },
            () => Array(9).fill(0)
        );

        this.fillBoard(board);

        return board;
    }

    static fillBoard(board: SudokuBoard): boolean {

        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {

                if (board[row][col] === 0) {

                    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

                    numbers.sort(() => Math.random() - 0.5);

                    for (const num of numbers) {

                        if (this.isValid(board, row, col, num)) {

                            board[row][col] = num;

                            if (this.fillBoard(board)) {
                                return true;
                            }

                            board[row][col] = 0;
                        }
                    }

                    return false;
                }
            }
        }

        return true;
    }
}