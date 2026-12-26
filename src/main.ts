import { SudokuGenerator } from './app/utils/sudoku.generator';
import {
    SudokuComponent,
    SelectedCell
} from './app/components/sudoku.component';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('Elemento #app não encontrado');
}

let board = SudokuGenerator.generatePuzzle(40);
let initialBoard = board.map(row => [...row]);
let notification: string | null = null;

let selectedNumber: number | null = null;
let selectedCell: SelectedCell | null = null;

const sudokuComponent = new SudokuComponent(app, {
    onCellSelect: handleCellSelect,
    onNumberSelect: handleNumberSelect,
    onNewGame: handleNewGame,
    onDismissNotification: handleDismissNotification
});

function render(): void {
    sudokuComponent.render(
        board,
        initialBoard,
        selectedCell,
        selectedNumber,
        notification
    );
}

function handleCellSelect(row: number, col: number): void {
    if (initialBoard[row][col] !== 0) {
        return;
    }

    selectedCell = { row, col };

    render();
}

function handleNumberSelect(number: number): void {
    selectedNumber = number;

    if (selectedCell !== null) {
        const { row, col } = selectedCell;

        if (SudokuGenerator.isValid(board, row, col, number)) {
            board[row][col] = number;

            selectedCell = null;
            selectedNumber = null;
            notification = null;
        } else {
            notification =
                'Número inválido! Já existe esse número na linha, coluna ou quadrante.';
        }
    }

    render();
}

function handleDismissNotification(): void {
    notification = null;
    render();
}

function handleNewGame(): void {
    board = SudokuGenerator.generatePuzzle(40);
    initialBoard = board.map(row => [...row]);

    selectedNumber = null;
    selectedCell = null;
    notification = null;

    render();
}

render();