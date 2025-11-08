// =====================================
// MENÚ INTERACTIVO DE JAVASCRIPT
// Código educativo con funciones organizadas
// =====================================
// Novedades incorporadas:
// - Nueva opción 5: Concatenación de cadenas y números (incluye nombres dobles en mayúscula/minúscula,
//   concatenación de números como strings vs operaciones matemáticas).
// - La calculadora avanzada ya incluye +, -, *, / y % (módulo).
// - Información personal mejorada: Ahora pide nombre y apellido, los concatena y muestra en mayúscula/minúscula.
// - Estructura mantenida: Funciones organizadas, validaciones, tips educativos y logging en consola.
// =====================================

// Función para mostrar el menú principal (actualizado con nueva opción)
function mostrarMenu() {
    return prompt(`
        === 🧠 MENÚ PRINCIPAL ===
        1. ➕ Suma básica de números
        2. 🧮 Calculadora avanzada (+, -, *, /, %)
        3. 👤 Información personal (con concatenación de nombres)
        4. 🔗 Concatenación de cadenas y números (nombres dobles, mayús/minús, números)
        5. 🎯 Juego: Adivina el número
        6. ℹ️ Mostrar créditos
        7. 🧹 Limpiar consola
        8. 🚪 Salir del programa
        
        Ingresa tu opción (1-8):`);
}

// Función para limpiar la consola
function limpiarConsola() {
    console.clear();
    actualizarOutput("Consola limpiada. Presiona F12 para ver la consola del navegador.");
    console.log("Consola limpiada ✅");
}

// Función para actualizar el área de resultados
function actualizarOutput(mensaje) {
    const outputDiv = document.getElementById('output');
    if (outputDiv) {
        outputDiv.innerHTML = `<p>${mensaje}</p>`;
    }
}

// Opción 1: Suma básica (sin cambios, pero con tip sobre concatenación numérica)
function sumaBasica() {
    console.log("=== SUMA BÁSICA ===");
    
    var x = prompt("Ingresa el primer número:");
    var y = prompt("Ingresa el segundo número:");
    
    // Validación de números
    if (x === null || y === null) {
        alert("Operación cancelada.");
        return;
    }
    
    if (isNaN(x) || isNaN(y)) {
        alert("¡Error! Debes ingresar números válidos.");
        return;
    }
    
    var resultadoMatematico = parseFloat(x) + parseFloat(y);
    var resultadoConcatenado = x + y; // Ejemplo de concatenación como strings
    
    var mensaje = `Suma matemática: ${x} + ${y} = ${resultadoMatematico}\nConcatenación (strings): "${x}" + "${y}" = "${resultadoConcatenado}"`;
    
    alert(mensaje);
    actualizarOutput(mensaje);
    console.log(mensaje);
    console.log("💡 Tip: Sin parseFloat(), los prompts devuelven strings y se concatenan (ej: '1' + '2' = '12'). Usa parseFloat() para matemáticas.");
}

// Opción 2: Calculadora avanzada (ya incluye +, -, *, /, % - sin cambios mayores)
function calculadoraAvanzada() {
    console.log("=== CALCULADORA AVANZADA ===");
    
    var x = prompt("Ingresa el primer número:");
    var y = prompt("Ingresa el segundo número:");
    var operacion = prompt("Elige operación:\n+ (suma)\n- (resta)\n* (multiplicación)\n/ (división)\n% (módulo)");
    
    if (x === null || y === null || operacion === null) {
        alert("Operación cancelada.");
        return;
    }
    
    if (isNaN(x) || isNaN(y)) {
        alert("¡Error! Debes ingresar números válidos.");
        return;
    }
    
    var num1 = parseFloat(x);
    var num2 = parseFloat(y);
    var resultado;
    var operacionSymbol;
    
    switch (operacion) {
        case '+':
            resultado = num1 + num2;
            operacionSymbol = '+';
            break;
        case '-':
            resultado = num1 - num2;
            operacionSymbol = '-';
            break;
        case '*':
            resultado = num1 * num2;
            operacionSymbol = '×';
            break;
        case '/':
            if (num2 === 0) {
                alert("¡Error! No se puede dividir por cero.");
                return;
            }
            resultado = num1 / num2;
            operacionSymbol = '÷';
            break;
        case '%':
            resultado = num1 % num2;
            operacionSymbol = '%';
            break;
        default:
            alert("Operación no válida. Usa +, -, *, / o %");
            return;
    }
    
    var resultadoRedondeado = Math.round(resultado * 100) / 100;
    var mensaje = `${num1} ${operacionSymbol} ${num2} = ${resultado} (redondeado: ${resultadoRedondeado})`;
    
    alert(mensaje);
    actualizarOutput(mensaje);
    console.log(mensaje);
    console.log("💡 Tip: switch es ideal para múltiples casos como las operaciones matemáticas (+, -, *, /, %).");
}

// Opción 3: Información personal (mejorada con concatenación de nombres dobles en mayús/minús)
function infoPersonal() {
    console.log("=== INFORMACIÓN PERSONAL (CON CONCATENACIÓN) ===");
    
    var nombre = prompt("Ingresa tu nombre:");
    var apellido = prompt("Ingresa tu apellido:");
    var edad = prompt("Ingresa tu edad:");
    var soltero = confirm("¿Estás soltero?\nAceptar = Sí\nCancelar = No");
    
    if (nombre === null || apellido === null || edad === null) {
        alert("Operación cancelada.");
        return;
    }
    
    if (isNaN(edad) || edad < 0 || edad > 150) {
        alert("¡Error! Ingresa una edad válida (0-150).");
        return;
    }
    
    // Concatenación de nombres dobles
    var nombreCompleto = nombre + " " + apellido;
    var nombreCompletoUpper = nombreCompleto.toUpperCase();
    var nombreCompletoLower = nombreCompleto.toLowerCase();
    
    var estadoCivil = soltero ? "Soltero/a" : "No soltero/a";
    var mayorEdad = parseInt(edad) >= 18 ? "Mayor de edad" : "Menor de edad";
    
    var mensaje = `
        📋 INFORMACIÓN PERSONAL:
        Nombre completo (normal): ${nombreCompleto}
        En mayúsculas: ${nombreCompletoUpper}
        En minúsculas: ${nombreCompletoLower}
        Edad: ${edad} años
        Estado civil: ${estadoCivil}
        ${mayorEdad}
    `;
    
    alert(mensaje);
    actualizarOutput(mensaje.replace(/\n/g, '<br>'));
    console.log(mensaje);
    console.log("💡 Tip: Concatenación de cadenas usa '+' (ej: nombre + ' ' + apellido). toUpperCase()/toLowerCase() cambian el caso.");
}

// Nueva Opción 4: Concatenación de cadenas y números (nombres dobles, mayús/minús, números)
function concatenacionCadenasYNumeros() {
    console.log("=== CONCATENACIÓN DE CADENAS Y NÚMEROS ===");
    
    // Parte 1: Concatenación de nombres dobles
    var nombre1 = prompt("Ingresa el primer nombre:");
    var nombre2 = prompt("Ingresa el segundo nombre (para concatenar doble cadena):");
    
    if (nombre1 === null || nombre2 === null) {
        alert("Operación cancelada.");
        return;
    }
    
    var nombresConcatenados = nombre1 + " " + nombre2;
    var nombresUpper = nombresConcatenados.toUpperCase();
    var nombresLower = nombresConcatenados.toLowerCase();
    
    var mensajeNombres = `
        🔗 CONCATENACIÓN DE NOMBRES DOBLES:
        Normal: ${nombresConcatenados}
        Mayúsculas: ${nombresUpper}
        Minúsculas: ${nombresLower}
    `;
    
    alert(mensajeNombres);
    console.log(mensajeNombres);
    
    // Parte 2: Concatenación de números (como strings vs matemáticas)
    var numStr1 = prompt("Ingresa un número como string (ej: '5'):");
    var numStr2 = prompt("Ingresa otro número como string (ej: '3'):");
    
    if (numStr1 === null || numStr2 === null) {
        alert("Operación cancelada.");
        return;
    }
    
    // Validación básica
    if (isNaN(numStr1) || isNaN(numStr2)) {
        alert("¡Error! Ingresa números válidos para esta demo.");
        return;
    }
    
    var num1Parsed = parseFloat(numStr1);
    var num2Parsed = parseFloat(numStr2);
    
    var concatenacionNumeros = numStr1 + numStr2; // Como strings: "5" + "3" = "53"
    var sumaNumeros = num1Parsed + num2Parsed; // Matemática: 5 + 3 = 8
    
    var mensajeNumeros = `
        🔢 CONCATENACIÓN DE NÚMEROS:
        Como strings: "${numStr1}" + "${numStr2}" = "${concatenacionNumeros}"
        Matemática (con parseFloat): ${num1Parsed} + ${num2Parsed} = ${sumaNumeros}
    `;
    
    alert(mensajeNumeros);
    console.log(mensajeNumeros);
    
    // Mensaje final combinado
    var mensajeFinal = mensajeNombres + "\n\n" + mensajeNumeros;
    actualizarOutput(mensajeFinal.replace(/\n/g, '<br>'));
    
    console.log("💡 Tip: La concatenación de números ocurre si no usas parseInt/parseFloat() (ej: '1' + 2 = '12'). Para matemáticas, siempre parsea primero.");
}

// Opción 5 (anterior 4): Juego de adivinanza (sin cambios)
function juegoAdivinanza() {
    console.log("=== JUEGO: ADIVINA EL NÚMERO ===");
    
    var numeroSecreto = Math.floor(Math.random() * 10) + 1;
    var intentos = 3;
    var adivinado = false;
    
    alert(`🎯 Adivina el número secreto entre 1 y 10\nTienes ${intentos} intentos`);
    
    for (var i = 1; i <= intentos; i++) {
        var adivinanza = prompt(`Intento ${i}/${intentos}: Ingresa tu número:`);
        
        if (adivinanza === null) {
            alert("Juego cancelado.");
            return;
        }
        
        if (isNaN(adivinanza) || parseInt(adivinanza) < 1 || parseInt(adivinanza) > 10) {
            alert("¡Número inválido! Debe ser entre 1 y 10.");
            i--; // No contar este intento
            continue;
        }
        
        var numAdiv = parseInt(adivinanza);
        
        if (numAdiv === numeroSecreto) {
            alert(`¡FELICIDADES! 🎉 Adivinaste el número ${numeroSecreto} en ${i} intento(s)`);
            adivinado = true;
            break;
        } else if (numAdiv < numeroSecreto) {
            alert("⬆️ Muy bajo. Intenta con un número mayor.");
        } else {
            alert("⬇️ Muy alto. Intenta con un número menor.");
        }
    }
    
    if (!adivinado) {
        alert(`😢 Perdiste. El número era: ${numeroSecreto}`);
    }
    
    var resultado = adivinado ? 
        `¡Ganaste! Número adivinado: ${numeroSecreto}` : 
        `Perdiste. Número secreto: ${numeroSecreto}`;
    
    actualizarOutput(resultado);
    console.log(resultado);
    console.log("💡 Tip: Math.random() genera números aleatorios entre 0 y 1");
}

// Opción 6 (anterior 5): Mostrar créditos (sin cambios)
function mostrarCreditos() {
    console.log("=== CRÉDITOS ===");
    
    var mensaje = `
        👨‍💻 Desarrollado por: Reynaldo Lozano
        📧 Email: rey7214935@email.com
        🎓 Nivel: Principiante en JavaScript
        📅 Fecha: ${new Date().toLocaleDateString()}
        
        Este proyecto educativo muestra:
        - Variables y tipos de datos
        - Operadores matemáticos (+, -, *, /, %)
        - Concatenación de cadenas (nombres dobles, mayús/minús)
        - Concatenación vs operaciones numéricas
        - Estructuras condicionales
        - Bucles y funciones
        - Manipulación del DOM
        - Interacción con el usuario
    `;
    
    alert(mensaje);
    actualizarOutput(mensaje.replace(/\n/g, '<br>'));
    console.log(mensaje);
}

// Función principal que maneja el menú
function iniciarPrograma() {
    console.log("🚀 Programa iniciado");
    console.log("==================================");
    console.log("Bienvenido al Menú Interactivo de JavaScript");
    console.log("Presiona los botones para interactuar o usa el menú completo");
    console.log("Nuevas funciones: Concatenación de nombres dobles y números");
    console.log("==================================");
    
    // Mensaje de bienvenida
    actualizarOutput("¡Bienvenido! Usa los botones o el menú completo para comenzar. Presiona F12 para ver la consola.");
}

// Inicializar el programa cuando se carga la página (actualizado con nuevo botón)
document.addEventListener('DOMContentLoaded', function() {
    iniciarPrograma();
    
    // Agregar evento para el botón de menú completo (sin cambios)
    const menuBtn = document.createElement('button');
    menuBtn.textContent = '📋 Menú Completo';
    menuBtn.className = 'control-btn';
    menuBtn.style.marginTop = '1rem';
    menuBtn.onclick = function() {
        menuCompleto();
    };
    
    // Nuevo botón para concatenación (agregado dinámicamente)
    const concatBtn = document.createElement('button');
    concatBtn.textContent = '🔗 Concatenar Cadenas/Números';
    concatBtn.className = 'control-btn';
    concatBtn.onclick = function() {
        concatenacionCadenasYNumeros();
    };
    concatBtn.style.marginTop = '0.5rem';
    
    const controlsGrid = document.querySelector('.controls-grid');
    if (controlsGrid) {
        controlsGrid.appendChild(menuBtn);
        controlsGrid.appendChild(concatBtn);
    }
});

// Función para el menú completo con prompts (actualizado con nueva opción)
function menuCompleto() {
    var opcion;
    do {
        opcion = mostrarMenu();
        
        switch (opcion) {
            case '1':
                sumaBasica();
                break;
            case '2':
                calculadoraAvanzada();
                break;
            case '3':
                infoPersonal();
                break;
            case '4':
                concatenacionCadenasYNumeros();
                break;
            case '5':
                juegoAdivinanza();
                break;
            case '6':
                mostrarCreditos();
                break;
            case '7':
                limpiarConsola();
                break;
            case '8':
                alert("¡Gracias por usar el programa! 👋");
                console.log("Programa finalizado");
                return;
            case null:
                alert("Menú cancelado");
                return;
            default:
                alert("Opción inválida. Elige un número del 1 al 8.");
        }
        
        // Pausa para continuar (excepto salida)
        if (opcion !== '8' && opcion !== null) {
            var continuar = confirm("¿Quieres continuar en el menú? (Aceptar: Sí)");
            if (!continuar) {
                alert("¡Adiós!");
                return;
            }
        }
        
    } while (opcion !== '8');
}
