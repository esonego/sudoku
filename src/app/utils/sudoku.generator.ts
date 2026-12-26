
import { SudokuBoard } from '../models/sudoku.model';

export class SudokuGenerator {


    static isValid(
        board: SudokuBoard,
        row: number,
        col: number,
        num: number
    ): boolean {

        for (let i = 0; i < 9; i++) {
            if (i !== col && board[row][i] === num) {
                return false;
            }
        }

        for (let i = 0; i < 9; i++) {
            if (i !== row && board[i][col] === num) {
                return false;
            }
        }

        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {

                const currentRow = startRow + i;
                const currentCol = startCol + j;

                if (
                    (currentRow !== row || currentCol !== col) &&
                    board[currentRow][currentCol] === num
                ) {
                    return false;
                }
            }
        }

        return true;
    }

    static createEmptyBoard(): SudokuBoard {
        return Array.from(
            { length: 9 },
            () => Array(9).fill(0)
        );
    }

    static shuffleNumbers(): number[] {
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        return numbers;
    }

    static fillBoard(board: SudokuBoard): boolean {

        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {

                if (board[row][col] === 0) {

                    const numbers = this.shuffleNumbers();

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

    static generateBoard(): SudokuBoard {
        const board = this.createEmptyBoard();

        this.fillBoard(board);

        return board;
    }

    static generatePuzzle(emptyCells: number = 40): SudokuBoard {

        const board = this.generateBoard();

        let removed = 0;

        while (removed < emptyCells) {

            const row = Math.floor(Math.random() * 9);
            const col = Math.floor(Math.random() * 9);

            if (board[row][col] !== 0) {
                board[row][col] = 0;
                removed++;
            }
        }

        return board;
    }

    static generateGame(emptyCells: number = 40): {
        board: SudokuBoard;
        solution: SudokuBoard;
    } {
        const solution = this.generateBoard();

        const board = solution.map(row => [...row]);

        let removed = 0;

        while (removed < emptyCells) {
            const row = Math.floor(Math.random() * 9);
            const col = Math.floor(Math.random() * 9);

            if (board[row][col] !== 0) {
                board[row][col] = 0;
                removed++;
            }
        }

        return { board, solution };
    }
}