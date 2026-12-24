import { SudokuGenerator } from './app/utils/sudoku.generator';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('Elemento #app não encontrado');
}

let board = SudokuGenerator.generatePuzzle(40);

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
                        value="${num === 0 ? '' : num}"
                        data-row="${rowIndex}"
                        data-col="${colIndex}"
                    />
                `).join('')
    ).join('')}
        </div>

        <button id="new-game">Novo Sudoku</button>
    `;

    const cells = app!.querySelectorAll<HTMLInputElement>('.cell');

    cells.forEach(cell => {
        cell.addEventListener('input', () => {
            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);
            const value = Number(cell.value);

            if (cell.value === '') {
                board[row][col] = 0;
            } else if (value >= 1 && value <= 9) {
                board[row][col] = value;
            } else {
                cell.value = '';
            }
        });
    });

    app!.querySelector('#new-game')!
        .addEventListener('click', () => {
            board = SudokuGenerator.generatePuzzle(40);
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
        margin: 30px auto;
        border: 3px solid #222;
    }

    .cell {
        width: 38px;
        height: 38px;
        box-sizing: border-box;
        text-align: center;
        font-size: 20px;
        border: 1px solid #aaa;
    }

    button {
        padding: 12px 24px;
        cursor: pointer;
    }
`;

document.head.appendChild(style);

renderBoard();