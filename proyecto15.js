// --- 1. Definición de las Tarjetas Didácticas (Flash Cards) ---

const flashCards = [
    {
        question: '¿Cuál es la diferencia principal entre un asteroide y un cometa?',
        answer: 'La diferencia principal radica en su composición. Los **asteroides** están compuestos principalmente de roca y metal. Los **cometas** están hechos de hielo, polvo y materiales rocosos volátiles, desarrollando una cola brillante al acercarse al Sol.',
    },
    {
        question: '¿Qué es una Unidad Astronómica (UA) y para qué se usa?',
        answer: 'Una Unidad Astronómica (UA) es la **distancia promedio entre la Tierra y el Sol**, aproximadamente 150 millones de kilómetros (o 93 millones de millas). Se usa para medir distancias dentro de nuestro Sistema Solar.',
    },
    {
        question: '¿Cómo se forma un agujero negro estelar?',
        answer: 'Un agujero negro estelar se forma cuando una **estrella masiva (generalmente más de 20 veces la masa del Sol)** agota su combustible nuclear y colapsa bajo su propia gravedad en una explosión de **supernova**. El núcleo restante es tan denso que nada puede escapar de su gravedad.',
    },
    {
        question: 'Explica qué es la Vía Láctea.',
        answer: 'La Vía Láctea es la **galaxia en espiral donde se encuentra nuestro Sistema Solar**. Se estima que contiene entre 100 mil y 400 mil millones de estrellas, y nuestro Sol se ubica en uno de sus brazos espirales exteriores, llamado el **Brazo de Orión**.',
    },
    {
        question: '¿Qué es la Ley de Hubble (o Ley de Hubble-Lemaître)?',
        answer: 'La Ley de Hubble establece que la **velocidad a la que una galaxia se aleja de nosotros es directamente proporcional a su distancia** respecto a la Tierra. Esta ley proporciona una fuerte evidencia de que el universo se está expandiendo.',
    }
];

// --- 2. Variables de Estado y Elementos del DOM ---

let currentCardIndex = 0;
const totalCards = flashCards.length;
let isFlipped = false;

const flashcard = document.getElementById('flashcard');
const cardQuestion = document.getElementById('card-question');
const cardAnswer = document.getElementById('card-answer');
const showAnswerBtn = document.getElementById('show-answer-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressIndicator = document.getElementById('progress-indicator');
const progressCounter = document.getElementById('progress-counter');

// --- 3. Funciones de Gestión del Estado y Renderizado ---

/**
 * Muestra la tarjeta actual y actualiza todos los elementos del DOM.
 */
function renderCard() {
    const currentCard = flashCards[currentCardIndex];

    // Actualizar el contenido de la tarjeta
    cardQuestion.innerHTML = currentCard.question;
    cardAnswer.innerHTML = currentCard.answer;

    // Actualizar el estado de volteo de la tarjeta
    if (isFlipped) {
        flashcard.classList.add('flipped');
        showAnswerBtn.textContent = 'Ocultar Respuesta';
    } else {
        flashcard.classList.remove('flipped');
        showAnswerBtn.textContent = 'Mostrar Respuesta';
    }

    // Actualizar la navegación (habilitar/deshabilitar botones)
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === totalCards - 1;

    // Actualizar la barra de progreso
    updateProgressBar();
}

/**
 * Actualiza la barra de progreso visual y el contador.
 */
function updateProgressBar() {
    const currentCardNumber = currentCardIndex + 1;
    const progressPercentage = (currentCardNumber / totalCards) * 100;
    
    // Actualizar la anchura del indicador
    progressIndicator.style.width = `${progressPercentage}%`;
    
    // Actualizar el texto del contador (ej. "5 de 20")
    progressCounter.textContent = `${currentCardNumber} de ${totalCards}`;
}


// --- 4. Manejadores de Eventos ---

/**
 * Voltea la tarjeta al hacer clic en ella o en el botón Mostrar/Ocultar Respuesta.
 */
function toggleFlip() {
    isFlipped = !isFlipped;
    renderCard();
}

/**
 * Muestra la tarjeta anterior.
 */
function showPreviousCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        isFlipped = false; // Resetear el estado de volteo
        renderCard();
    }
}

/**
 * Muestra la tarjeta siguiente.
 */
function showNextCard() {
    if (currentCardIndex < totalCards - 1) {
        currentCardIndex++;
        isFlipped = false; // Resetear el estado de volteo
        renderCard();
    }
}

// --- 5. Inicialización ---

// Añadir escuchadores de eventos
showAnswerBtn.addEventListener('click', toggleFlip);
prevBtn.addEventListener('click', showPreviousCard);
nextBtn.addEventListener('click', showNextCard);

// Cargar la primera tarjeta al iniciar la aplicación
renderCard();