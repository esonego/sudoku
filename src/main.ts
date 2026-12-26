import { SudokuGenerator } from './app/utils/sudoku.generator';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('Elemento #app não encontrado');
}

let board = SudokuGenerator.generatePuzzle(40);
let initialBoard = board.map(row => [...row]);
let selectedNumber: number | null = null;
let selectedCell: { row: number; col: number } | null = null;

function renderBoard(): void {
    app!.innerHTML = `
        <h1>Meu Sudoku</h1>

        <div id="board">
            ${board.map((row, rowIndex) =>
        row.map((num, colIndex) => `
                    <div
                        class="cell ${num !== 0 ? 'fixed' : ''}"
                        data-row="${rowIndex}"
                        data-col="${colIndex}"
                    >
                        ${num === 0 ? '' : num}
                    </div>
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

            if (selectedCell !== null && selectedNumber !== null) {
                const { row, col } = selectedCell;

                if (initialBoard[row][col] !== 0) {
                    return;
                }

                if (SudokuGenerator.isValid(board, row, col, selectedNumber)) {
                    board[row][col] = selectedNumber;

                    selectedCell = null;
                    selectedNumber = null;

                    renderBoard();
                } else {
                    alert('Número inválido! Já existe esse número na linha, coluna ou quadrado menor.');
                }
            }
        });
    });

    const cells = app!.querySelectorAll<HTMLDivElement>('.cell');

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);

            if (board[row][col] !== 0) {
                return;
            }

            selectedCell = { row, col };

            cells.forEach(c => {
                c.classList.remove('selected-cell');
            });

            cell.classList.add('selected-cell');
        });
    });

    app!.querySelector('#new-game')!
        .addEventListener('click', () => {
            board = SudokuGenerator.generatePuzzle(40);
            initialBoard = board.map(row => [...row]);

            selectedNumber = null;
            selectedCell = null;

            renderBoard();
        });
}

const style = document.createElement('style');

style.textContent = `
    * {
        box-sizing: border-box;
    }

    body {
        font-family: Arial, sans-serif;
        text-align: center;
        background: #f1f3f8;
        color: #222;
    }

    h1 {
        margin-top: 35px;
        font-size: 32px;
    }

    #board {
        display: grid;
        grid-template-columns: repeat(9, 45px);
        grid-template-rows: repeat(9, 45px);
        width: fit-content;
        margin: 30px auto 20px;
        border: 3px solid #222;
        background: #222;
    }

    .cell {
        width: 45px;
        height: 45px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        background: white;
        color: #333;
        border: 1px solid #ccc;
        cursor: pointer;
        user-select: none;
        transition: background 0.15s;
    }

    .cell.fixed {
        background: #e8eaf0;
        color: #222;
        font-weight: bold;
    }

    .cell.selected-cell {
        background: #a8d5ff;
        border: 2px solid #2583db;
    }

    .cell[data-col="2"],
    .cell[data-col="5"] {
        border-right: 3px solid #222;
    }

    .cell[data-row="2"],
    .cell[data-row="5"] {
        border-bottom: 3px solid #222;
    }

    #number-selector {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin: 25px auto;
    }

    .number {
        width: 43px;
        height: 43px;
        font-size: 20px;
        font-weight: bold;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        background: white;
        color: #333;
        box-shadow: 0 2px 5px #00000015;
        transition: 0.2s;
    }

    .number:hover {
        background: #dcecff;
        transform: translateY(-2px);
    }

    .number.selected {
        background: #2583db;
        color: white;
    }

    #new-game {
        padding: 12px 28px;
        border: none;
        border-radius: 8px;
        background: #2583db;
        color: white;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: 0.2s;
    }

    #new-game:hover {
        background: #1768b5;
    }
`;

document.head.appendChild(style);

renderBoard();