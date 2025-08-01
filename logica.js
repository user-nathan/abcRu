
let abecedarioRuso = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё',
    'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М',
    'Н', 'О', 'П', 'Р', 'С', 'Т', 'У',
    'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ',
    'Ы', 'Ь', 'Э', 'Ю', 'Я'];




let audiosLetras = [
    "audios/1.mp3",
    "audios/2.mp3",
    "audios/3.mp3",
    "audios/4.mp3",
    "audios/5.mp3",
    "audios/6.mp3",
    "audios/7.mp3",
    "audios/8.mp3",
    "audios/9.mp3",
    "audios/10.mp3",
    "audios/11.mp3",
    "audios/12.mp3",
    "audios/13.mp3",
    "audios/14.mp3",
    "audios/15.mp3",
    "audios/16.mp3",
    "audios/17.mp3",
    "audios/18.mp3",
    "audios/19.mp3",
    "audios/20.mp3",
    "audios/21.mp3",
    "audios/22.mp3",
    "audios/23.mp3",
    "audios/24.mp3",
    "audios/25.mp3",
    "audios/26.mp3",
    "audios/27.mp3",
    "audios/28.mp3",
    "audios/29.mp3",
    "audios/30.mp3",
    "audios/31.mp3",
    "audios/32.mp3",
    "audios/33.mp3"
];

let juegoTerminado = sessionStorage.getItem('juegoTerminado') === 'true' ? true : false;

function terminarJuego() {
    document.getElementById('contenedorBotones').innerHTML = '';
    document.getElementById('botonSiguiente').style.display = 'none';
    document.getElementById('repetirAudio').style.display = 'none';
    document.getElementById('imgVidas').style.display = 'none';
    document.getElementById('reiniciarJuego').style.display = 'inline-block';
    sessionStorage.setItem('vidas', cantidadVidas);

}
let cantidadVidas = sessionStorage.getItem('vidas');
cantidadVidas = cantidadVidas ? parseInt(cantidadVidas) : 3;



document.getElementById('reiniciarJuego').addEventListener('click', () => {
    contador = 0;
    cantidadVidas=3;
    juegoTerminado = false; // Permite que el juego funcione de nuevo
    sessionStorage.setItem('juegoTerminado', 'false');
    sessionStorage.setItem('vidas', cantidadVidas);

    sessionStorage.setItem('contador', contador);

    document.getElementById('botonSiguiente').style.display = 'inline-block';
    document.getElementById('repetirAudio').style.display = 'inline-block';
    document.getElementById('imgVidas').style.display = 'flex';
    document.getElementById('reiniciarJuego').style.display = 'none';

    dibujarVidas();
    elegirLetra();
    letrasAleatorias();
    mezclarYmostrar();
    reproducirAudioLetra();
});







// elige la letra del array en orden                         
//let contador=0;
let contador = sessionStorage.getItem('contador');
contador = contador ? parseInt(contador) : 0;

let letraElegida;

const contenedorVidas = document.getElementById("imgVidas");

// Función para dibujar las vidas
function dibujarVidas() {
    contenedorVidas.innerHTML = ""; // Limpia antes de volver a dibujar
    if (juegoTerminado) return; // Evita mostrar botones si ya terminó
    for (let i = 0; i < cantidadVidas; i++) {
        const img = document.createElement("img");
        img.src = "imagenes/vida.png"; // Cambia por tu imagen
        img.alt = "vida";
        img.width = 50;
        img.style.margin = "5px";
        contenedorVidas.appendChild(img);
    }
}


function perderVida() {

    if (cantidadVidas > 0) {
        cantidadVidas--;
        dibujarVidas();
    }

    if (cantidadVidas === 0) {
        alert("¡Juego terminado!");
        // Aquí puedes reiniciar o desactivar el juego
        juegoTerminado = true;  // Bloquea el juego
        sessionStorage.setItem('juegoTerminado', 'true');
        sessionStorage.setItem('vidas', cantidadVidas);

        terminarJuego();
    }
}


dibujarVidas();

// Si el juego estaba terminado al cargar la página, ocultar elementos y mostrar botón de reinicio
if (juegoTerminado) {
    terminarJuego();
}





function elegirLetra() {
    if (juegoTerminado) return; // Evita mostrar botones si ya terminó
    let longitud = abecedarioRuso.length;
    letraElegida = abecedarioRuso[contador];
    console.log(letraElegida);

}

/*function mostrarElegida(){
    let div =document.getElementById('mostrarLetra');
    div.textContent="letra elegida: " + letraElegida;
}*/


function reproducirAudioLetra() {
    const audioSrc = audiosLetras[contador];
    const audio = new Audio(audioSrc);
    audio.play().catch(e => console.warn("No se pudo reproducir el audio:", e));

}


// elige dos nuevas letras diferentes a la correcta para que no se repitan
let letra2;
let letra3;
function letrasAleatorias() {
    do {
        letra2 = abecedarioRuso[Math.floor(Math.random() * abecedarioRuso.length)]
        letra3 = abecedarioRuso[Math.floor(Math.random() * abecedarioRuso.length)]
    } while (
        letra2 === letraElegida || letra3 === letraElegida || letra2 === letra3
    );
}

//mezcla las letras seleccionadas y las imprime en 3 botones

const sonidoCorrecto = new Audio('audios/correcto.mp3');
const sonidoError = new Audio('audios/fallo.mp3');

let arr;
function mezclarYmostrar() {
    if (juegoTerminado) return; // Evita mostrar botones si ya terminó
    arr = [letraElegida, letra2, letra3];
    // 1. Recorremos el array desde el último índice hasta el segundo (i > 0)
    for (let i = arr.length - 1; i > 0; i--) {

        // 2. Generamos un índice aleatorio j entre 0 y i (inclusive)
        let j = Math.floor(Math.random() * (i + 1));

        // 3. Intercambiamos el elemento en la posición i con el elemento en la posición j
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // 4. Una vez mezclado, recorremos el array e imprimimos cada elemento
    // Limpiar contenedor antes de agregar botones
    let contenedor = document.getElementById('contenedorBotones');
    contenedor.innerHTML = '';

    // Crear y agregar botones
    arr.forEach((item, index) => {
        let boton = document.createElement('button');
        boton.textContent = item;
        boton.classList.add('boton');
        boton.addEventListener('click', () => {
            if (item === letraElegida) {
                sonidoCorrecto.play();
                console.log("correcto");
            } else {
                sonidoError.play();
                console.log("incorrecto");
                //boton.style.border='2px solid red';
                perderVida();
            }
        }
        );
        contenedor.appendChild(boton);
        // Usa un pequeño retraso para el efecto desvanecido escalonado
        setTimeout(() => {
            boton.classList.add('visible');
        }, 200 * index);
    });
}


if (!juegoTerminado) {
    elegirLetra();
    /*mostrarElegida();*/
    letrasAleatorias();
    mezclarYmostrar();
    
}
siguiente();

document.getElementById('repetirAudio').addEventListener('click', () => {

    reproducirAudioLetra();
});


function siguiente() {
    let botonSiguiente = document.getElementById('botonSiguiente');
    botonSiguiente.addEventListener('click', function () {
        if (juegoTerminado) return; // No hacer nada si el juego terminó
        if (contador < abecedarioRuso.length - 1) {
            contador++;
            sessionStorage.setItem('contador', contador);
            
            elegirLetra();
            /*mostrarElegida();*/
            letrasAleatorias();
            mezclarYmostrar();
            reproducirAudioLetra();  // 🔊 Reproduce automáticamente al cambiar de letra
        } else {
            alert("fin");
            juegoTerminado = true;  // Bloquea el juego
            sessionStorage.setItem('juegoTerminado', 'true');
            
            terminarJuego();
        }
    });
}








/*siguiente();*/


