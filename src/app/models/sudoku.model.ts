export type SudokuBoard = number[][];

export class Sudoku {
    board: SudokuBoard;

    constructor() {
        this.board = Array.from({ length: 9 }, () =>
            Array(9).fill(0)
        );
    }
}
