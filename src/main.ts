import { SudokuGenerator } from './app/utils/sudoku.generator';
import {
    SudokuComponent,
    SelectedCell
} from './app/components/sudoku.component';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('Elemento #app não encontrado');
}

let game = SudokuGenerator.generateGame(40);
let board = game.board;
let solution = game.solution;
let initialBoard = board.map(row => [...row]);
let selectedNumber: number | null = null;
let selectedCell: SelectedCell | null = null;
let notification: string | null = null;
let isWon = false;
let isStarted = false;
let isDarkTheme = true;

const sudokuComponent = new SudokuComponent(app, {
    onCellSelect: handleCellSelect,
    onNumberSelect: handleNumberSelect,
    onNewGame: handleNewGame,
    onStartGame: handleStartGame,
    onDismissNotification: handleDismissNotification,
    onValidate: handleValidate,
    onToggleTheme: toggleTheme,
});

function isBoardComplete(): boolean {
    return board.every(row =>
        row.every(number => number !== 0)
    );
}

function render(): void {
    sudokuComponent.render(
        board,
        initialBoard,
        selectedCell,
        selectedNumber,
        notification,
        isBoardComplete(),
        isWon,
        isStarted
    );
}

function handleStartGame(): void {
    isStarted = true;
    render();
}

function handleCellSelect(row: number, col: number): void {
    if (!isStarted || isWon || initialBoard[row][col] !== 0) {
        return;
    }

    selectedCell = { row, col };
    render();
}

function handleNumberSelect(number: number): void {
    if (!isStarted || isWon || selectedCell === null) {
        return;
    }

    const { row, col } = selectedCell;

    if (initialBoard[row][col] !== 0) {
        return;
    }

    if (SudokuGenerator.isValid(board, row, col, number)) {
        board[row][col] = number;

        selectedCell = null;
        selectedNumber = null;
        notification = null;
    } else {
        selectedNumber = number;

        notification =
            'Número errado! Já existe esse número na linha, coluna ou quadrado.';
    }

    render();
}

function handleValidate(): void {
    if (!isStarted || !isBoardComplete() || isWon) {
        return;
    }

    const isCorrect = board.every((row, rowIndex) =>
        row.every((number, colIndex) =>
            number === solution[rowIndex][colIndex]
        )
    );

    if (isCorrect) {
        isWon = true;
        notification = 'Boa! Você completou o Sudoku :)';
    } else {
        notification =
            'Ainda existem erros. Corrija o tabuleiro e tente outra vez!';
    }

    render();
}

function handleDismissNotification(): void {
    notification = null;
    render();
}

function handleNewGame(): void {
    game = SudokuGenerator.generateGame(40);

    board = game.board;
    solution = game.solution;
    initialBoard = board.map(row => [...row]);

    selectedNumber = null;
    selectedCell = null;
    notification = null;
    isWon = false;
    isStarted = false;

    render();
}

function toggleTheme(): void {
    isDarkTheme = !isDarkTheme;

    document.body.classList.toggle('light-theme', !isDarkTheme);

    render();
}

render();