document.addEventListener('DOMContentLoaded', () => {

    const pixelBot = document.getElementById("pixel-bot");
    const juegoContenedor = document.getElementById("juego-contenedor");
    const mensajeJuego = document.getElementById("mensaje-juego");
    const puntuacionDisplay = document.getElementById("puntuacion");
    const nivelDisplay = document.getElementById("nivel-juego");
    const suelo = document.getElementById("suelo");
    const nombreJugadorDisplay = document.getElementById("nombre-jugador");

    let isJumping = false;
    let botBottom = 30;
    let score = 0;
    let nivel = 1;
    let gameOver = true;
    let obstacleInterval;

    const gameWidth = 900;

    // -------------------------------------------------------
    // Pedir nombre al iniciar
    // -------------------------------------------------------
    let nombreJugador = prompt("Ingrese su nombre:");
    if (!nombreJugador || nombreJugador.trim() === "") {
        nombreJugador = "Jugador";
    }
    nombreJugadorDisplay.textContent = "Jugador: " + nombreJugador;

    // -------------------------------------------------------
    // Cambiar fondo dinámicamente
    // -------------------------------------------------------
    function actualizarFondo() {
        if (score % 10 < 5) {
            juegoContenedor.classList.remove("fondo-oscuro");
            juegoContenedor.classList.add("fondo-normal");
        } else {
            juegoContenedor.classList.remove("fondo-normal");
            juegoContenedor.classList.add("fondo-oscuro");
        }
    }

    // -------------------------------------------------------
    // Actualizar nivel
    // -------------------------------------------------------
    function actualizarNivel() {
        nivel = Math.floor(score / 5) + 1;
        nivelDisplay.textContent = "Nivel: " + nivel;
    }

    // -------------------------------------------------------
    // SALTO
    // -------------------------------------------------------
    function jump() {
        if (isJumping) return;
        isJumping = true;

        let jumpHeight = 150;
        let jumpSpeed = 10;
        let currentJumpHeight = 0;

        const upTimer = setInterval(() => {
            if (currentJumpHeight >= jumpHeight) {
                clearInterval(upTimer);

                const downTimer = setInterval(() => {
                    if (botBottom <= 30) {
                        clearInterval(downTimer);
                        botBottom = 30;
                        pixelBot.style.bottom = botBottom + "px";
                        isJumping = false;
                    }
                    botBottom -= jumpSpeed;
                    pixelBot.style.bottom = botBottom + "px";
                }, 20);

            } else {
                botBottom += jumpSpeed;
                currentJumpHeight += jumpSpeed;
                pixelBot.style.bottom = botBottom + "px";
            }
        }, 20);
    }

    // -------------------------------------------------------
    // Obstáculos
    // -------------------------------------------------------
    function generarObstaculo() {
        if (gameOver) return;

        let obstaclePosition = gameWidth;
        const obstacle = document.createElement("div");
        obstacle.classList.add("obstaculo");
        juegoContenedor.appendChild(obstacle);

        const mover = setInterval(() => {

            // Punto ganado → obstáculo salió de pantalla
            if (obstaclePosition < -30) {
                clearInterval(mover);
                obstacle.remove();

                score++;
                puntuacionDisplay.textContent = "Puntuación: " + score;

                actualizarFondo();
                actualizarNivel();
            }

            // Colisión
            if (
                obstaclePosition > 50 &&
                obstaclePosition < 100 &&
                botBottom < 80
            ) {
                clearInterval(mover);
                clearInterval(obstacleInterval);
                gameOver = true;

                mensajeJuego.textContent =
                    "GAME OVER\n" +
                    "Jugador: " + nombreJugador + "\n" +
                    "Puntuación final: " + score + "\n" +
                    "Nivel alcanzado: " + nivel + "\n\n" +
                    "Presiona ESPACIO para reiniciar";

                mensajeJuego.style.display = "block";
                suelo.style.animationPlayState = "pause";
            }

            // Movimiento continuo
            obstaclePosition -= 10;
            obstacle.style.left = obstaclePosition + "px";

        }, 20);
    }

    // -------------------------------------------------------
    // Iniciar juego
    // -------------------------------------------------------
    function iniciarJuego() {
        document.querySelectorAll(".obstaculo").forEach(o => o.remove());

        score = 0;
        nivel = 1;
        botBottom = 30;

        puntuacionDisplay.textContent = "Puntuación: 0";
        nivelDisplay.textContent = "Nivel: 1";
        pixelBot.style.bottom = "30px";

        gameOver = false;
        isJumping = false;

        mensajeJuego.style.display = "none";
        suelo.style.animationPlayState = "running";

        juegoContenedor.classList.add("fondo-normal");
        juegoContenedor.classList.remove("fondo-oscuro");

        clearInterval(obstacleInterval);
        obstacleInterval = setInterval(generarObstaculo, 2000);
    }

    // -------------------------------------------------------
    // Controles
    // -------------------------------------------------------
    document.addEventListener("keydown", (e) => {
        if (e.code === "Space") {
            if (gameOver) {
                iniciarJuego();
            } else {
                jump();
            }
        }
    });

    // Mostrar mensaje inicial
    mensajeJuego.style.display = "block";
    suelo.style.animationPlayState = "pause";
});
