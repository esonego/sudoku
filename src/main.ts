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
let elapsedSeconds = 0;
let startTime: number | null = null;
let timerInterval: number | null = null;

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
        isStarted,
        formatTime(elapsedSeconds)
    );
}

function handleStartGame(): void {
    isStarted = true;
    startTimer();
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
        stopTimer();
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

    resetTimer();

    render();
}

function toggleTheme(): void {
    isDarkTheme = !isDarkTheme;

    document.body.classList.toggle('light-theme', !isDarkTheme);

    render();
}

function formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function startTimer(): void {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
    }

    startTime = Date.now();
    elapsedSeconds = 0;

    timerInterval = window.setInterval(() => {
        if (startTime === null) {
            return;
        }

        elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
        sudokuComponent.updateTimer(formatTime(elapsedSeconds));
    }, 1000);
}

function stopTimer(): void {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer(): void {
    stopTimer();

    elapsedSeconds = 0;
    startTime = null;

    sudokuComponent.updateTimer('00:00');
}

render();