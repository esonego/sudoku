import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { SudokuGenerator } from './app/utils/sudoku.generator';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [JsonPipe],
    template: `
        <h1>Meu Sudoku</h1>

        <pre>{{ board | json }}</pre>

        <button (click)="newGame()">Novo Sudoku</button>
    `
})
class AppComponent {

    board = SudokuGenerator.generatePuzzle(40);

    newGame() {
        this.board = SudokuGenerator.generatePuzzle(40);
    }
}

bootstrapApplication(AppComponent)
    .catch(error => console.error(error));