import { SudokuBoard } from '../models/sudoku.model';

export interface SelectedCell {
    row: number;
    col: number;
}

export interface SudokuEvents {
    onCellSelect: (row: number, col: number) => void;
    onNumberSelect: (number: number) => void;
    onNewGame: () => void;
    onDismissNotification: () => void;
    onValidate: () => void;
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
        isWon: boolean
    ): void {
        this.app.innerHTML = `
        <h1>Exercite o cérebro com <span class="highlight">Sudoku Diário!</span></h1>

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
    `;

        this.bindEvents();
    }

    private bindEvents(): void {
        const cells = this.app.querySelectorAll<HTMLDivElement>('.cell');

        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.col);

                this.events.onCellSelect(row, col);
            });
                this.app
                .querySelector<HTMLButtonElement>('.notification-close')
                ?.addEventListener('click', () => {
                    this.events.onDismissNotification();
                });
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
    }
}