import { SudokuGenerator } from './app/utils/sudoku.generator';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('Elemento #app não encontrado');
}

let board = SudokuGenerator.generatePuzzle(40);
let selectedNumber: number | null = null;
let selectedCell: { row: number; col: number } | null = null;

function renderBoard(): void {
    app!.innerHTML = `
        <h1>Meu Sudoku</h1>

        <div id="board">
            ${board.map((row, rowIndex) =>
        row.map((num, colIndex) => `
                    <input
                        class="cell"
                        type="text"
                        maxlength="1"
                        readonly
                        value="${num === 0 ? '' : num}"
                        data-row="${rowIndex}"
                        data-col="${colIndex}"
                        ${num !== 0 ? 'disabled' : ''}
                    />
                `).join('')
    ).join('')}
        </div>

        <div id="number-selector">
            ${Array.from({ length: 9 }, (_, i) => i + 1)
        .map(num => `
                    <button
                        class="number"
                        data-number="${num}"
                        type="button"
                    >
                        ${num}
                    </button>
                `).join('')}
        </div>

        <button id="new-game">Novo Sudoku</button>
    `;

    const numberButtons = app!.querySelectorAll<HTMLButtonElement>('.number');

    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            selectedNumber = Number(button.dataset.number);

            numberButtons.forEach(btn => {
                btn.classList.remove('selected');
            });

            button.classList.add('selected');

            if (selectedCell !== null) {
                board[selectedCell.row][selectedCell.col] = selectedNumber;

                selectedCell = null;
                selectedNumber = null;

                renderBoard();
            }
        });
    });

    const cells = app!.querySelectorAll<HTMLInputElement>('.cell');

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);

            if (board[row][col] !== 0) {
                return;
            }

            selectedCell = { row, col };

            cells.forEach(c => c.classList.remove('selected-cell'));
            cell.classList.add('selected-cell');
        });
    });

    app!.querySelector('#new-game')!
        .addEventListener('click', () => {
            board = SudokuGenerator.generatePuzzle(40);
            selectedNumber = null;
            renderBoard();
        });
}

const style = document.createElement('style');

style.textContent = `
    body {
        font-family: Arial, sans-serif;
        text-align: center;
        background: #f4f4f4;
    }

    #board {
        display: grid;
        grid-template-columns: repeat(9, 40px);
        width: fit-content;
        margin: 30px auto 15px;
        border: 3px solid #222;
    }

    .cell {
        width: 38px;
        height: 38px;
        box-sizing: border-box;
        text-align: center;
        font-size: 20px;
        border: 1px solid #aaa;
        background: white;
        color: #222;
        cursor: pointer;
    }

    .cell:disabled {
        background: #ddd;
        color: #222;
        opacity: 1;
        font-weight: bold;
    }

    #number-selector {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin: 20px auto;
    }

    .number {
        width: 40px;
        height: 40px;
        font-size: 20px;
        font-weight: bold;
        border: 1px solid #aaa;
        border-radius: 5px;
        cursor: pointer;
        background: white;
    }

    .number:hover {
        background: #e0e0e0;
    }

    .number.selected {
        background: #333;
        color: white;
        border-color: #333;
    }

    #new-game {
        padding: 12px 24px;
        cursor: pointer;
        margin-top: 10px;
    }
`;

document.head.appendChild(style);

renderBoard();