import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { SudokuGenerator } from './utils/sudoku.generator';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [JsonPipe],
    template: `
    <h1>Meu Sudoku</h1>

    <pre>{{ board | json }}</pre>

    <button (click)="newGame()">
      Novo Sudoku
    </button>
  `
})
export class AppComponent {

    board = SudokuGenerator.generateBoard();

    newGame(): void {
        this.board = SudokuGenerator.generateBoard();
    }

}