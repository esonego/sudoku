(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=class{static isValid(e,t,n,r){for(let i=0;i<9;i++)if(i!==n&&e[t][i]===r)return!1;for(let i=0;i<9;i++)if(i!==t&&e[i][n]===r)return!1;let i=Math.floor(t/3)*3,a=Math.floor(n/3)*3;for(let o=0;o<3;o++)for(let s=0;s<3;s++){let c=i+o,l=a+s;if((c!==t||l!==n)&&e[c][l]===r)return!1}return!0}static createEmptyBoard(){return Array.from({length:9},()=>Array(9).fill(0))}static shuffleNumbers(){let e=[1,2,3,4,5,6,7,8,9];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}static fillBoard(e){for(let t=0;t<9;t++)for(let n=0;n<9;n++)if(e[t][n]===0){let r=this.shuffleNumbers();for(let i of r)if(this.isValid(e,t,n,i)){if(e[t][n]=i,this.fillBoard(e))return!0;e[t][n]=0}return!1}return!0}static generateBoard(){let e=this.createEmptyBoard();return this.fillBoard(e),e}static generatePuzzle(e=40){let t=this.generateBoard(),n=0;for(;n<e;){let e=Math.floor(Math.random()*9),r=Math.floor(Math.random()*9);t[e][r]!==0&&(t[e][r]=0,n++)}return t}static generateGame(e=40){let t=this.generateBoard(),n=t.map(e=>[...e]),r=0;for(;r<e;){let e=Math.floor(Math.random()*9),t=Math.floor(Math.random()*9);n[e][t]!==0&&(n[e][t]=0,r++)}return{board:n,solution:t}}},t=class{app;events;constructor(e,t){this.app=e,this.events=t}render(e,t,n,r,i,a,o){this.app.innerHTML=`
        <h1>Exercite o cérebro com <span class="highlight">Sudoku Diário!</span></h1>

        ${i?`
            <div class="notification ${o?`success`:`error`}">
                <span>${i}</span>

                <button
                    class="notification-close"
                    type="button"
                    aria-label="Fechar aviso"
                >
                    &times;
                </button>
            </div>
        `:``}

        <div id="board">
            ${e.map((e,r)=>e.map((e,i)=>{let a=t[r][i]!==0,o=n?.row===r&&n?.col===i;return`
                        <div
                            class="cell
                                ${a?`fixed`:``}
                                ${o?`selected-cell`:``}"
                            data-row="${r}"
                            data-col="${i}"
                        >
                            ${e===0?``:e}
                        </div>
                    `}).join(``)).join(``)}
        </div>

        <div id="number-selector">
            ${Array.from({length:9},(e,t)=>t+1).map(e=>`
                <button
                    class="number ${r===e?`selected`:``}"
                    data-number="${e}"
                    type="button">
                    ${e}
                </button>
        `).join(``)}
        </div>

        <div class="game-actions">
            <button
                id="validate"
                type="button"
                ${!a||o?`disabled`:``}>
                Confirmar resposta
            </button>
        
            ${o?`
                <button id="new-game" type="button">
                    Jogar novamente
                </button>
            `:``}
        </div>
    `,this.bindEvents()}bindEvents(){this.app.querySelectorAll(`.cell`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.row),n=Number(e.dataset.col);this.events.onCellSelect(t,n)}),this.app.querySelector(`.notification-close`)?.addEventListener(`click`,()=>{this.events.onDismissNotification()})}),this.app.querySelectorAll(`.number`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.number);this.events.onNumberSelect(t)})}),this.app.querySelector(`#new-game`)?.addEventListener(`click`,()=>{this.events.onNewGame()}),this.app.querySelector(`#validate`)?.addEventListener(`click`,()=>{this.events.onValidate()})}},n=document.querySelector(`#app`);if(!n)throw Error(`Elemento #app não encontrado`);var r=e.generateGame(40),i=r.board,a=r.solution,o=i.map(e=>[...e]),s=null,c=null,l=null,u=!1,d=new t(n,{onCellSelect:function(e,t){u||o[e][t]!==0||(c={row:e,col:t},p())},onNumberSelect:function(t){if(u||c===null)return;let{row:n,col:r}=c;o[n][r]===0&&(e.isValid(i,n,r,t)?(i[n][r]=t,l=s=c=null):(s=t,l=`Número errado! Já existe esse número na linha, coluna ou quadrado.`),p())},onNewGame:function(){r=e.generateGame(40),i=r.board,a=r.solution,o=i.map(e=>[...e]),l=c=s=null,u=!1,p()},onDismissNotification:function(){l=null,p()},onValidate:function(){f()&&!u&&(i.every((e,t)=>e.every((e,n)=>e===a[t][n]))?(u=!0,l=`Boa! Você completou o Sudoku :)`):l=`Ainda existem está faltando algo :( Corrija o tabuleiro e tente outra vez!`,p())}});function f(){return i.every(e=>e.every(e=>e!==0))}function p(){d.render(i,o,c,s,l,f(),u)}p();