import { SudokuBoard } from '../models/sudoku.model';

export interface SelectedCell {
    row: number;
    col: number;
}

export interface SudokuEvents {
    onCellSelect: (row: number, col: number) => void;
    onNumberSelect: (number: number) => void;
    onNewGame: () => void;
    onStartGame: () => void;
    onDismissNotification: () => void;
    onValidate: () => void;
    onToggleTheme: () => void;
}

export class SudokuComponent {
    constructor(
        private readonly app: HTMLDivElement,
        private readonly events: SudokuEvents
    ) {}

    render(
        board: SudokuBoard,
        initialBoard: SudokuBoard,
        selectedCell: SelectedCell | null,
        selectedNumber: number | null,
        notification: string | null,
        isComplete: boolean,
        isWon: boolean,
        isStarted: boolean,
        elapsedTime: string
    ): void {
        this.app.innerHTML = `
        <main class="game-container">
            <h1>Exercite o cérebro com <span class="highlight">Sudoku Diário!</span></h1>

            <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Alternar tema">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2"/>
                    <path d="M12 20v2"/>
                    <path d="m4.93 4.93 1.42 1.42"/>
                    <path d="m17.65 17.65 1.42 1.42"/>
                    <path d="M2 12h2"/>
                    <path d="M20 12h2"/>
                    <path d="m6.35 17.65-1.42 1.42"/>
                    <path d="m19.07 4.93-1.42 1.42"/>
                </svg>
            </button>

            ${!isStarted ? `
                <section class="start-screen">
                    <div class="start-content">
                        <h2>Pronto para jogar?</h2>
                        <p>Prepare-se para exercitar o cérebro e completar o desafio de hoje.</p>

                        <button id="start-game" type="button">
                            Iniciar partida
                        </button>
                    </div>
                </section>
            ` : `
                ${notification ? `
                    <div class="notification ${isWon ? 'success' : 'error'}">
                        <span>${notification}</span>

                        <button
                            class="notification-close"
                            type="button"
                            aria-label="Fechar aviso"
                        >
                            &times;
                        </button>
                    </div>
                ` : ''}
    
                <div class="timer">
                    <span class="timer-label">Tempo</span>
                    <span id="timer">${elapsedTime}</span>
                </div>

                <div id="board">
                    ${board.map((row, rowIndex) =>
            row.map((num, colIndex) => {
                const isFixed = initialBoard[rowIndex][colIndex] !== 0;
                const isSelected =
                    selectedCell?.row === rowIndex &&
                    selectedCell?.col === colIndex;

                return `
                                <div
                                    class="cell
                                        ${isFixed ? 'fixed' : ''}
                                        ${isSelected ? 'selected-cell' : ''}"
                                    data-row="${rowIndex}"
                                    data-col="${colIndex}"
                                >
                                    ${num === 0 ? '' : num}
                                </div>
                            `;
            }).join('')
        ).join('')}
                </div>

                <div id="number-selector">
                    ${Array.from({ length: 9 }, (_, i) => i + 1)
            .map(num => `
                            <button
                                class="number ${selectedNumber === num ? 'selected' : ''}"
                                data-number="${num}"
                                type="button">
                                ${num}
                            </button>
                        `).join('')}
                </div>

                <div class="game-actions">
                    <button
                        id="validate"
                        type="button"
                        ${!isComplete || isWon ? 'disabled' : ''}>
                        Confirmar resposta
                    </button>

                    ${isWon ? `
                        <button id="new-game" type="button">
                            Jogar novamente
                        </button>
                    ` : ''}
                </div>
            `}
        </main>

        <footer class="footer">
            <p><span>Sudoku diário - </span>Desenvolvido por <strong>Eric Sonego.</strong></p>
        </footer>
        `;

        this.bindEvents();
    }

    private bindEvents(): void {
        this.app
            .querySelector<HTMLButtonElement>('#start-game')
            ?.addEventListener('click', () => {
                this.events.onStartGame();
            });

        const cells = this.app.querySelectorAll<HTMLDivElement>('.cell');

        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.col);

                this.events.onCellSelect(row, col);
            });
        });

        this.app
            .querySelector<HTMLButtonElement>('.notification-close')
            ?.addEventListener('click', () => {
                this.events.onDismissNotification();
            });

        const numberButtons =
            this.app.querySelectorAll<HTMLButtonElement>('.number');

        numberButtons.forEach(button => {
            button.addEventListener('click', () => {
                const number = Number(button.dataset.number);

                this.events.onNumberSelect(number);
            });
        });

        this.app
            .querySelector<HTMLButtonElement>('#new-game')
            ?.addEventListener('click', () => {
                this.events.onNewGame();
            });

        this.app
            .querySelector<HTMLButtonElement>('#validate')
            ?.addEventListener('click', () => {
                this.events.onValidate();
            });

        this.app
            .querySelector<HTMLButtonElement>('#theme-toggle')
            ?.addEventListener('click', () => {
                this.events.onToggleTheme();
            });
    }

    updateTimer(time: string): void {
        const timer = this.app.querySelector<HTMLSpanElement>('#timer');

        if (timer) {
            timer.textContent = time;
        }
    }
}