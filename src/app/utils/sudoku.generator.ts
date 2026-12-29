import { SudokuBoard } from '../models/sudoku.model';

export class SudokuGenerator {

    private static readonly SIZE = 9;

    static generateGame(emptyCells: number = 40): {
        board: SudokuBoard;
        solution: SudokuBoard;
    } {
        const solution = this.generateBoard();

        const board = solution.map(row => [...row]);

        let removedCells = 0;

        while (removedCells < emptyCells) {
            const row = Math.floor(Math.random() * this.SIZE);
            const col = Math.floor(Math.random() * this.SIZE);

            if (board[row][col] !== 0) {
                board[row][col] = 0;
                removedCells++;
            }
        }

        return {
            board,
            solution
        };
    }

    private static generateBoard(): SudokuBoard {
        const board: SudokuBoard = Array.from(
            { length: this.SIZE },
            () => Array(this.SIZE).fill(0)
        );

        this.fillBoard(board);

        return board;
    }

    private static fillBoard(board: SudokuBoard): boolean {
        for (let row = 0; row < this.SIZE; row++) {
            for (let col = 0; col < this.SIZE; col++) {

                if (board[row][col] === 0) {
                    const numbers = this.shuffleNumbers();

                    for (const number of numbers) {
                        if (this.isValid(board, row, col, number)) {
                            board[row][col] = number;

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

    private static shuffleNumbers(): number[] {
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        return numbers;
    }

    static isValid(
        board: SudokuBoard,
        row: number,
        col: number,
        number: number
    ): boolean {

        for (let i = 0; i < this.SIZE; i++) {
            if (board[row][i] === number) {
                return false;
            }

            if (board[i][col] === number) {
                return false;
            }
        }

        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;

        for (let i = startRow; i < startRow + 3; i++) {
            for (let j = startCol; j < startCol + 3; j++) {
                if (board[i][j] === number) {
                    return false;
                }
            }
        }

        return true;
    }
}