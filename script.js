// Seleção dos elementos
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const display = document.getElementById('display');

let timer = 0;
let intervalTimer;

// Função para atualizar o cronômetro
function startTimer() {
    clearInterval(intervalTimer);
        intervalTimer = setInterval(() => {
                timer += 0.01;
                        if (timer > 8) {
                                    timer = 8;
                                                clearInterval(intervalTimer);
                                                        }
                                                                timerEl.textContent = timer.toFixed(2);
                                                                    }, 10);
                                                                    }

                                                                    // Parar cronômetro
                                                                    function stopTimer() {
                                                                        clearInterval(intervalTimer);
                                                                        }

                                                                        // Zerar cronômetro
                                                                        function resetTimer() {
                                                                            clearInterval(intervalTimer);
                                                                                timer = 0;
                                                                                    timerEl.textContent = "0.00";
                                                                                    }

                                                                                    // Botões
                                                                                    startBtn.addEventListener('click', startTimer);
                                                                                    stopBtn.addEventListener('click', stopTimer);
                                                                                    resetBtn.addEventListener('click', resetTimer);

                                                                                    // ------------------------------
                                                                                    // Iniciar cronômetro com toque na tela
                                                                                    // ------------------------------
                                                                                    display.addEventListener('touchstart', () => {
                                                                                        startTimer();
                                                                                            console.log('Cronômetro iniciado pelo toque na tela!');
                                                                                            });

                                                                                            // Para teste em computador, também funciona com clique
                                                                                            display.addEventListener('click', () => {
                                                                                                startTimer();
                                                                                                });