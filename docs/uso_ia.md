Conversación con Gemini

como se utiliza el border color?

¡Hola! Usar la propiedad border-color en CSS es bastante sencillo, pero tiene algunos trucos bajo la manga para cuando quieres ponerte creativo con el diseño.

Aquí tienes el desglose de cómo aplicarlo:
1. El requisito indispensable

Para que border-color funcione, el elemento debe tener un estilo de borde definido. Si no declaras un border-style (como solid, dashed, etc.), el borde tendrá un ancho de 0 y no verás ningún color, por mucho que lo intentes.
CSS

.caja {
  border-style: solid; /* ¡Obligatorio! */
  border-color: red;
}

2. Formas de asignar colores

Puedes usar diferentes formatos dependiendo de qué tan específico quieras ser:

    Nombres de colores: red, blue, transparent.

    Hexadecimal: #ff5733.

    RGB / RGBA: rgb(255, 0, 0) o rgba(0, 0, 0, 0.5) (para transparencias).

    HSL: hsl(120, 100%, 50%).

3. Control por lados (Shorthand)

No tienes que conformarte con un solo color para todo el cuadro. Puedes pasarle de uno a cuatro valores:

    1 valor: border-color: red; (Todos los lados iguales).

    2 valores: border-color: red blue; (Arriba/Abajo son rojos, Izquierda/Derecha son azules).

    3 valores: border-color: red green blue; (Arriba rojo, Laterales verdes, Abajo azul).

    4 valores: border-color: red green blue yellow; (Orden: Arriba, Derecha, Abajo, Izquierda — como las agujas del reloj).

4. Propiedades específicas

Si prefieres ser más directo y evitar confusiones, puedes atacar un solo lado:

    border-top-color

    border-right-color

    border-bottom-color

    border-left-color

5. El "atajo" profesional (border)

Casi siempre verás el color integrado en la propiedad abreviada border, que combina ancho, estilo y color en una sola línea:
CSS

.boton {
  border: 2px dashed #4CAF50;
}

    Tip de experto: Si no defines un border-color, el navegador usará por defecto el color del texto del elemento (currentColor). ¡Es un truco útil para que los bordes cambien de color automáticamente cuando cambias el color de la fuente!

¿Estás intentando diseñar algo específico, como un botón o una tarjeta, o solo estás explorando las propiedades?

y para darle un borde del lado derecho solamente?

Si solo quieres que el borde aparezca en el lado derecho, tienes dos caminos principales. Todo depende de si quieres escribir menos código o ser más específico.

Aquí tienes cómo hacerlo:
1. La forma directa (border-right)

Esta es la propiedad "shorthand" o abreviada para el lado derecho. En una sola línea defines el grosor, el estilo y el color:
CSS

.mi-elemento {
  border-right: 4px solid #ff5733;
}

2. Desglosando las propiedades

Si ya tienes otros bordes definidos o prefieres separar cada característica para que sea más legible, puedes usar:

    border-right-width: El grosor (ej. 2px).

    border-right-style: El estilo (ej. solid, dashed).

    border-right-color: El color (ej. blue).

CSS

.mi-elemento {
  border-right-width: 5px;
  border-right-style: double;
  border-right-color: green;
}

3. El truco de "limpiar" los otros bordes

A veces, un elemento ya trae bordes por defecto (como los botones o inputs). Para dejar solo el derecho, primero quitas todos y luego activas el que quieres:
CSS

.boton-especial {
  border: none; /* Quitamos todos los bordes */
  border-right: 3px solid black; /* Solo activamos el derecho */
}

¿Cuándo se usa esto?

Es muy común verlo en:

    Menús de navegación: Para separar los botones con una pequeña línea vertical.

    Sidebars: Para crear una línea divisoria entre el contenido principal y la barra lateral.

    Citas de texto (Blockquotes): Aunque normalmente se usa el izquierdo, algunos diseños usan el derecho para estilos específicos.

¿Qué tipo de componente estás construyendo con este borde?

y como puedo centrar unos divs?

Centrar un div es uno de los desafíos clásicos de CSS, pero hoy en día es mucho más fácil gracias a las herramientas modernas. Dependiendo de si quieres centrar el contenido dentro del div o el div dentro de otro, aquí tienes las mejores formas de hacerlo:
1. El método moderno: Flexbox (Recomendado)

Es la forma más flexible y rápida. Se aplica sobre el padre (el contenedor) para centrar a sus hijos.
CSS

.contenedor-padre {
  display: flex;
  justify-content: center; /* Centrado horizontal */
  align-items: center;     /* Centrado vertical */
  height: 100vh;           /* Altura necesaria para ver el centrado vertical */
}

2. El método "Todopoderoso": CSS Grid

Si solo tienes un elemento hijo y quieres que quede perfectamente en el medio con solo dos líneas de código:
CSS

.contenedor-padre {
  display: grid;
  place-items: center;
  height: 100vh;
}

3. El método clásico: Margen Automático

Si solo necesitas centrarlo horizontalmente y el div tiene un ancho fijo, este es el camino de la vieja escuela que nunca falla:
CSS

.hijo {
  width: 50%;       /* O un ancho fijo como 300px */
  margin: 0 auto;   /* 0 arriba/abajo, auto a los lados */
}

4. Centrado Absoluto (Para casos específicos)

Útil cuando necesitas que un elemento flote sobre otros (como un modal o un popup).
CSS

.hijo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* El truco de magia para el ajuste final */
}

¿Cuál elegir?

    Usa Flexbox si tienes varios elementos que alinear en fila o columna.

    Usa Grid si quieres la forma más corta de centrar un solo bloque.

    Usa Margin: auto si solo te importa el eje horizontal y no quieres líos con el contenedor padre.

¿Estás intentando centrar una estructura completa de la página o solo un pequeño elemento como un botón?

me referia dejarlo al medio

Entiendo perfectamente. En el mundo de CSS, "dejarlo al medio" casi siempre significa que quieres el centrado total (tanto horizontal como vertical) para que el elemento quede como el punto de mira de una diana.

Aquí tienes las 3 formas más efectivas de lograrlo, ordenadas de la más moderna a la más clásica:
1. Con CSS Grid (La más corta)

Si quieres centrar un div (o varios) dentro de un contenedor con el mínimo código posible, esta es la ganadora. Solo necesitas aplicar esto al contenedor padre:
CSS

.padre {
  display: grid;
  place-items: center; /* Centra en ambos ejes a la vez */
  height: 100vh;       /* 100vh hace que el padre ocupe toda la pantalla */
}

2. Con Flexbox (La más usada)

Es el estándar actual. Te da mucho control si después decides añadir más elementos. Se aplica también al contenedor padre:
CSS

.padre {
  display: flex;
  justify-content: center; /* Centro horizontal */
  align-items: center;     /* Centro vertical */
  height: 100vh;           /* Importante: el padre debe tener altura */
}

3. Con Posicionamiento Absoluto

Se usa cuando quieres centrar un elemento respecto a toda la pantalla o a un contenedor específico, sin que le afecten los demás elementos.
CSS

.hijo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* Esto compensa el tamaño del propio div */
}

Un detalle crucial: La altura del padre

El error más común al intentar centrar algo "al medio" de la pantalla es olvidar que, por defecto, un div solo mide lo que mide su contenido.

    Nota: Si el contenedor padre no tiene una altura definida (como height: 100vh;), el hijo se centrará horizontalmente, pero verás que se queda "arriba" porque el padre no tiene espacio hacia abajo para bajarlo.

¿Te ha funcionado alguno de estos métodos o el div se te sigue resistiendo en alguna esquina?

me referia a dejar estos centrados:


Este es mi CSS de los divs:


#pendiente{

border-radius: 10px;

border-left: 5px solid #3b82f6;

background-color: white;

display: inline-block;

justify-content: center;

}


#en-progreso{

border-radius: 10px;

border-left: 5px solid #f59e0b;

background-color: white;

display: inline-block;

justify-content: center;

}


#completadas{

border-radius: 10px;

border-left: 5px solid #10b981;

background-color: white;

display: inline-block;

justify-content: center;

}


Y el HTML:


<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=\, initial-scale=1.0">

<link rel="stylesheet" href="/assets/css/style.css">

<title>Gestor de Tareas</title>

</head>

<body>


<header>

<h1>Formulario Agregar Tarea</h1>

</header>


<div class="inscripcion-tarea">


<div class="modulo">

<label for="descripcion">Descripción:</label>

<textarea id="descripcion" required></textarea>

</div>


<div class="modulo">

<label for="prioridad">Prioridad:</label>

<select id="prioridad" required>

<option value="">Seleccionar...</option>

<option value="alta">Alta</option>

<option value="media">Media</option>

<option value="baja">Baja</option>

</select>

</div>


<div class="modulo">

<label for="fecha">Fecha límite:</label>

<input type="date" id="fecha" required>

</div>


<button type="submit">Agregar Tarea</button>

</div>


<div class="columna" id="pendiente">

<h3>Pendientes: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>


<div class="columna" id="en-progreso">

<h3>En progreso: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>


<div class="columna" id="completadas">

<h3>Completadas: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>


<footer></footer>

</body>

</html>

    Consulta realizada correctamente

¡Ahora sí está claro! El problema es que estás usando display: inline-block en los elementos hijo, pero para centrarlos horizontalmente como un grupo, la magia debe ocurrir en el padre.

Como tus div están sueltos en el body, el "padre" es directamente la etiqueta <body>. Sin embargo, lo más limpio es envolver esas tres tarjetas en un nuevo contenedor.

Aquí tienes la solución paso a paso:
1. Envuelve tus tarjetas en el HTML

Cierra esas tres columnas en un solo div (por ejemplo, con la clase contenedor-estadisticas):
HTML

<div class="contenedor-estadisticas">
    <div class="columna" id="pendiente">...</div>
    <div class="columna" id="en-progreso">...</div>
    <div class="columna" id="completadas">...</div>
</div>

2. Aplica Flexbox al contenedor en el CSS

Elimina el display: inline-block y el justify-content de tus IDs individuales (ya que no hacían nada ahí) y añade esto:
CSS

.contenedor-estadisticas {
    display: flex;            /* Activa el modo flexible */
    justify-content: center;  /* Centra las tarjetas horizontalmente */
    gap: 20px;               /* Da espacio entre las tarjetas sin usar margins raros */
    padding: 20px;           /* Un poco de aire alrededor */
}

/* Limpia tus IDs eliminando lo que sobra */
#pendiente, #en-progreso, #completadas {
    border-radius: 10px;
    background-color: white;
    padding: 10px 20px;      /* Para que el texto no toque los bordes */
    /* Ya no necesitan inline-block ni justify-content aquí */
}

¿Por qué lo tuyo no funcionaba?

    justify-content: Solo funciona en elementos que tienen display: flex o display: grid. Al ponérselo a los hijos con inline-block, el navegador simplemente lo ignoraba.

    inline-block: Alinea los elementos como si fueran palabras en un párrafo. Para centrarlos así, tendrías que haber puesto text-align: center al padre, pero Flexbox es mucho más moderno y fácil de controlar.

Un pequeño consejo extra

Veo en tu captura que el texto está muy pegado a los bordes. Te recomiendo añadir un poco de padding a tus IDs (como puse en el ejemplo de arriba) para que las tarjetas respiren y se vean mucho más profesionales.

¿Quieres que también queden alineadas verticalmente si una es más alta que otra?

como puedo hacer para que el footer se pegue a la parte de abajo de la pantalla?

Ese es otro de los grandes "dolores de cabeza" al empezar en CSS. Si el contenido de tu página es poco (como en tu caso, que solo tienes el formulario y las tres tarjetas), el footer tiende a subir y quedarse flotando a mitad de la pantalla.

La forma más moderna y sólida de solucionar esto es usando Flexbox en el body. Aquí tienes los pasos:
1. Configura el body para que sea un contenedor flexible

Debes decirle al body que ocupe al menos el 100% de la altura de la pantalla y que organice sus hijos (header, contenido, footer) en columna.
CSS

body {
    margin: 0;
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* Obliga al body a medir toda la pantalla */
}

2. Haz que el contenido principal "empuje" al footer

Para que el footer se vaya hasta abajo, necesitas un elemento en medio que crezca y ocupe todo el espacio sobrante. En tu HTML, podrías envolver todo lo que está entre el header y el footer en una etiqueta <main>.

HTML corregido:
HTML

<body>
    <header>...</header>

    <main>
        <div class="inscripcion-tarea">...</div>
        <div class="contenedor-estadisticas">...</div>
    </main>

    <footer>Este es el pie de página</footer>
</body>

CSS para el <main>:
CSS

main {
    flex: 1; /* Esto le dice: "estírate todo lo que puedas para empujar al resto" */
}

¿Cómo funciona esto?

Al darle al body un min-height: 100vh, te aseguras de que siempre sea tan alto como la pantalla. Al ponerle flex: 1 al contenido central (main), este actúa como un resorte: si hay poco contenido, se estira para llenar el hueco, enviando el footer automáticamente al final de la pantalla. Si hay mucho contenido, el main simplemente crece y el footer se queda al final del scroll de forma natural.
Una alternativa rápida (sin cambiar el HTML)

Si no quieres añadir la etiqueta <main>, puedes aplicarle a tu footer un margen superior automático:
CSS

footer {
    margin-top: auto;
}

(Para que esto funcione, el body todavía necesita tener el display: flex, flex-direction: column y el min-height: 100vh que mencionamos antes).

¿Te gustaría que le pongamos algún estilo visual al footer para que destaque, como un color de fondo o borde?

no habia otra manera mas facil?

¡Te entiendo! A veces Flexbox parece mucha configuración para algo que suena simple. Si buscas el camino más corto posible sin tener que crear etiquetas nuevas como <main>, existe una forma "clásica" usando posicionamiento absoluto.

Aquí tienes la versión más directa:
La opción rápida (Position Fixed/Absolute)

Si solo quieres que el footer esté abajo sin importar nada más, puedes usar esto:
CSS

footer {
    position: fixed; /* O absolute, si quieres que se mueva con el scroll */
    bottom: 0;       /* Pegado al borde inferior */
    left: 0;         /* Pegado a la izquierda */
    width: 100%;     /* Que ocupe todo el ancho */
    background-color: #333; /* Un color para que lo veas */
    height: 50px;    /* Dale una altura fija */
}

¿Por qué esta no es siempre la "mejor" aunque sea la más fácil?

Hay un pequeño truco con este método: el footer tapará tu contenido.
Como el footer ahora "flota" sobre la página (porque le pusiste fixed o absolute), si tienes muchas tareas, la última quedará escondida detrás del footer.

Para arreglar eso, tendrías que añadirle un margen al body:
CSS

body {
    margin-bottom: 50px; /* La misma altura que le diste al footer */
}

Resumen de opciones
Método	Facilidad	Resultado
Flexbox	Media	El footer siempre está al final, sin tapar nada. Es el estándar profesional.
Fixed	Muy Fácil	El footer siempre está visible en pantalla (flotando).
Absolute	Fácil	El footer se queda al final de la página, pero requiere que el padre sea relative.

Si lo que buscas es algo rápido para que no se vea feo mientras programas, usa el position: fixed. Si quieres que la página se comporte bien cuando tengas 100 tareas, te recomiendo darle una oportunidad a la opción de Flexbox que vimos antes.

¿Probamos con la de fixed a ver qué tal queda?

Ahora necesito un JS que haga esto:


Agregar tarea: Desde formulario → pendientes

Cambiar estado: Botones en cada tarjeta

Eliminar tarea: Botón eliminar en tarjeta

Contadores: Actualizar automáticamente

Validación: Campos no vacíos


Este es mi HTML:


<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=\, initial-scale=1.0">

<link rel="stylesheet" href="/assets/css/style.css">

<title>Gestor de Tareas</title>

</head>

<body>


<header>

<h1>Formulario Agregar Tarea</h1>

</header>


<div class="inscripcion-tarea">


<div class="modulo">

<label for="descripcion">Descripción:</label>

<textarea id="descripcion" required></textarea>

</div>


<div class="modulo">

<label for="prioridad">Prioridad:</label>

<select id="prioridad" required>

<option value="">Seleccionar...</option>

<option value="alta">Alta</option>

<option value="media">Media</option>

<option value="baja">Baja</option>

</select>

</div>


<div class="modulo">

<label for="fecha">Fecha límite:</label>

<input type="date" id="fecha" required>

</div>


<button type="submit">Agregar Tarea</button>

</div>


<div class="contenedor-estadisticas">


<div class="columna" id="pendiente">

<h3>Pendientes: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>


<div class="columna" id="en-progreso">

<h3>En progreso: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>


<div class="columna" id="completadas">

<h3>Completadas: <span class="contador">0</span></h3>

<div class="tareas-container"></div>

</div>

</div>


<footer>

<h5>Luis Cerda | <a href="https://github.com/Nylarion" target="_blank">Mi GitHub</a> </h5>

</footer>

</body>

</html>


Y este es mi CSS:


body{

margin: 0px;

padding: 0px;

font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

font-size: 16px;

background-color: #dcdcdc;

}


header{

background-color: #2563eb;

color: white;

padding: 20px;

text-align: center;

}


.inscripcion-tarea{

border-top: 10px solid #7c3aed;

background-color: white;

padding: 20px;

margin: 50px;

border-radius: 5px;

}


.modulo{

background-color: #F5F5F5;

border-left: 5px solid #10b981;

padding: 30px;

margin: 20px;

border-radius: 5px;

}


label{

display: block;

}


button{

padding: 10px;

background-color: #2563eb;

border-radius: 5px;

color: white;

border: #2563eb;

display: flex;

justify-content: center;

}


button:hover{

background-color: #3b82f6;

}


.contenedor-estadisticas{

display: flex;

justify-content: center;

gap: 20px;

padding: 20px;

}


#pendiente{

border-radius: 10px;

border-left: 5px solid #3b82f6;

background-color: white;

padding: 20px 100px 20px 100px;

}


#en-progreso{

border-radius: 10px;

border-left: 5px solid #f59e0b;

background-color: white;

padding: 20px 100px 20px 100px;

}


#completadas{

border-radius: 10px;

border-left: 5px solid #10b981;

background-color: white;

padding: 20px 100px 20px 100px;

}


footer{

background-color: #2563eb;

color: white;

text-align: center;

position: fixed;

bottom: 0;

left: 0;

width: 100%;

height: 50px;

}


a{

color: white;

text-decoration: none;

}

¡Perfecto! Para que esto funcione de forma dinámica, vamos a usar un array de objetos para guardar las tareas y una función que "dibuje" la interfaz cada vez que algo cambie.

Antes de copiar el código, un pequeño ajuste en tu HTML: al botón de "Agregar Tarea" agrégale un id="btn-agregar" para que sea más fácil de atrapar desde JS.

Aquí tienes el archivo script.js:
JavaScript

// 1. Selección de elementos del DOM
const descripcionInput = document.querySelector('#descripcion');
const prioridadInput = document.querySelector('#prioridad');
const fechaInput = document.querySelector('#fecha');
const btnAgregar = document.querySelector('button[type="submit"]');

// 2. Array para almacenar las tareas
let tareas = [];

// 3. Función para agregar tarea
btnAgregar.addEventListener('click', (e) => {
    e.preventDefault();

    // Validación: campos no vacíos
    if (descripcionInput.value === "" || prioridadInput.value === "" || fechaInput.value === "") {
        alert("Por favor, rellena todos los campos");
        return;
    }

    // Crear el objeto tarea
    const nuevaTarea = {
        id: Date.now(),
        descripcion: descripcionInput.value,
        prioridad: prioridadInput.value,
        fecha: fechaInput.value,
        estado: 'pendiente' // estado inicial
    };

    // Guardar y renderizar
    tareas.push(nuevaTarea);
    limpiarFormulario();
    renderizarTareas();
});

// 4. Función para limpiar el formulario
function limpiarFormulario() {
    descripcionInput.value = "";
    prioridadInput.value = "";
    fechaInput.value = "";
}

// 5. Función principal para dibujar las tareas
function renderizarTareas() {
    // Contenedores
    const contenedores = {
        pendiente: document.querySelector('#pendiente .tareas-container'),
        'en-progreso': document.querySelector('#en-progreso .tareas-container'),
        completadas: document.querySelector('#completadas .tareas-container')
    };

    // Limpiar contenedores antes de re-dibujar
    Object.values(contenedores).forEach(c => c.innerHTML = "");

    // Dibujar cada tarea
    tareas.forEach(tarea => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-tarea';
        tarjeta.style = "border: 1px solid #ddd; margin-top: 10px; padding: 10px; border-radius: 5px; background: #fafafa;";
        
        tarjeta.innerHTML = `
            <p><strong>${tarea.descripcion}</strong></p>
            <p><small>Prioridad: ${tarea.prioridad} | Fecha: ${tarea.fecha}</small></p>
            <div style="display: flex; gap: 5px; margin-top: 5px;">
                ${tarea.estado !== 'completadas' ? `<button onclick="cambiarEstado(${tarea.id})" style="background: #10b981; font-size: 12px;">Siguiente</button>` : ''}
                <button onclick="eliminarTarea(${tarea.id})" style="background: #ef4444; font-size: 12px;">Eliminar</button>
            </div>
        `;
        
        contenedores[tarea.estado].appendChild(tarjeta);
    });

    actualizarContadores();
}

// 6. Cambiar estado (flujo: pendiente -> en-progreso -> completadas)
window.cambiarEstado = function(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea.estado === 'pendiente') tarea.estado = 'en-progreso';
    else if (tarea.estado === 'en-progreso') tarea.estado = 'completadas';
    renderizarTareas();
};

// 7. Eliminar tarea
window.eliminarTarea = function(id) {
    tareas = tareas.filter(t => t.id !== id);
    renderizarTareas();
};

// 8. Actualizar los números de las columnas
function actualizarContadores() {
    document.querySelector('#pendiente .contador').innerText = tareas.filter(t => t.estado === 'pendiente').length;
    document.querySelector('#en-progreso .contador').innerText = tareas.filter(t => t.estado === 'en-progreso').length;
    document.querySelector('#completadas .contador').innerText = tareas.filter(t => t.estado === 'completadas').length;
}

Notas sobre los cambios:

    IDs y Atrapado de datos: El JS busca exactamente los IDs que pusiste en tu HTML.

    Flujo de estados: He creado una lógica simple donde el botón "Siguiente" mueve la tarea de columna. Si la tarea llega a "Completadas", el botón de siguiente desaparece.

    Contadores: La función actualizarContadores filtra el array cada vez que borras o mueves algo para mostrar el número real.

    Estilo de la tarjeta: Te añadí un poco de estilo "en línea" dentro del JS para que las tareas no se vean como texto plano, pero lo ideal sería que esos estilos los pases a tu archivo .css.

¡No olvides enlazar el script al final de tu body con <script src="assets/js/script.js"></script>!

esta bien, solo 1 cosa, podrias añadir una validacion mas y seria que no se puedan agregar tareas de fechas que ya hayan pasado? Por ejemplo, que no se puedan agregar tareas para ayer. Y dame el code completo de js con los cambios.

¡Claro! Es una validación muy necesaria para que el gestor sea realista.

Para lograrlo, compararemos la fecha ingresada con la fecha actual. Un pequeño truco en JS es que, al comparar fechas, debemos "limpiar" las horas para que solo compare el día, mes y año, permitiendo así agregar tareas para el mismo día de hoy.

Aquí tienes el código completo y corregido:
JavaScript

// 1. Selección de elementos del DOM
const descripcionInput = document.querySelector('#descripcion');
const prioridadInput = document.querySelector('#prioridad');
const fechaInput = document.querySelector('#fecha');
const btnAgregar = document.querySelector('button[type="submit"]');

// 2. Array para almacenar las tareas
let tareas = [];

// 3. Función para agregar tarea
btnAgregar.addEventListener('click', (e) => {
    e.preventDefault();

    // --- VALIDACIONES ---
    const descripcion = descripcionInput.value.trim();
    const prioridad = prioridadInput.value;
    const fechaSeleccionada = fechaInput.value;

    // A. Campos vacíos
    if (descripcion === "" || prioridad === "" || fechaSeleccionada === "") {
        alert("Por favor, rellena todos los campos.");
        return;
    }

    // B. Fecha pasada
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0); // Resetear horas para comparar solo fechas
    const fechaTarea = new Date(fechaSeleccionada);
    fechaTarea.setMinutes(fechaTarea.getMinutes() + fechaTarea.getTimezoneOffset()); // Ajuste de zona horaria
    fechaTarea.setHours(0, 0, 0, 0);

    if (fechaTarea < hoy) {
        alert("No puedes agregar tareas con fechas pasadas.");
        return;
    }

    // --- CREACIÓN DE TAREA ---
    const nuevaTarea = {
        id: Date.now(),
        descripcion: descripcion,
        prioridad: prioridad,
        fecha: fechaSeleccionada,
        estado: 'pendiente'
    };

    tareas.push(nuevaTarea);
    limpiarFormulario();
    renderizarTareas();
});

// 4. Función para limpiar el formulario
function limpiarFormulario() {
    descripcionInput.value = "";
    prioridadInput.value = "";
    fechaInput.value = "";
}

// 5. Función principal para dibujar las tareas
function renderizarTareas() {
    const contenedores = {
        pendiente: document.querySelector('#pendiente .tareas-container'),
        'en-progreso': document.querySelector('#en-progreso .tareas-container'),
        completadas: document.querySelector('#completadas .tareas-container')
    };

    // Limpiar antes de re-dibujar
    Object.values(contenedores).forEach(c => c.innerHTML = "");

    tareas.forEach(tarea => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-tarea';
        // Estilos básicos para que se vea bien dentro de tus columnas
        tarjeta.style = "border: 1px solid #eee; margin-top: 15px; padding: 15px; border-radius: 8px; background: #f9f9f9; box-shadow: 0 2px 4px rgba(0,0,0,0.05); color: #333;";
        
        tarjeta.innerHTML = `
            <p style="margin: 0 0 10px 0;"><strong>${tarea.descripcion}</strong></p>
            <p style="margin: 0; font-size: 0.85em; color: #666;">
                Prioridad: <span style="text-transform: capitalize;">${tarea.prioridad}</span><br>
                Fecha: ${tarea.fecha}
            </p>
            <div style="display: flex; gap: 10px; margin-top: 12px;">
                ${tarea.estado !== 'completadas' ? 
                    `<button onclick="cambiarEstado(${tarea.id})" style="background: #10b981; padding: 5px 10px; cursor: pointer;">Avanzar</button>` : 
                    ''
                }
                <button onclick="eliminarTarea(${tarea.id})" style="background: #ef4444; padding: 5px 10px; cursor: pointer;">Eliminar</button>
            </div>
        `;
        
        contenedores[tarea.estado].appendChild(tarjeta);
    });

    actualizarContadores();
}

// 6. Cambiar estado
window.cambiarEstado = function(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea.estado === 'pendiente') {
        tarea.estado = 'en-progreso';
    } else if (tarea.estado === 'en-progreso') {
        tarea.estado = 'completadas';
    }
    renderizarTareas();
};

// 7. Eliminar tarea
window.eliminarTarea = function(id) {
    if(confirm("¿Estás seguro de eliminar esta tarea?")) {
        tareas = tareas.filter(t => t.id !== id);
        renderizarTareas();
    }
};

// 8. Actualizar contadores
function actualizarContadores() {
    document.querySelector('#pendiente .contador').innerText = tareas.filter(t => t.estado === 'pendiente').length;
    document.querySelector('#en-progreso .contador').innerText = tareas.filter(t => t.estado === 'en-progreso').length;
    document.querySelector('#completadas .contador').innerText = tareas.filter(t => t.estado === 'completadas').length;
}

¿Qué añadí de nuevo?

    Lógica de Fechas: He usado setHours(0,0,0,0) tanto en la fecha actual como en la de la tarea. Esto evita que el programa te rechace una tarea de "hoy" solo porque la hora actual sea las 3:00 PM y la tarea se considere de las 00:00 AM.

    Ajuste de Timezone: Al leer fechas desde un input date, JS a veces las interpreta en UTC y te "resta" un día dependiendo de dónde vivas. He añadido un pequeño ajuste de timezoneOffset para que la fecha seleccionada sea exacta a la que ves en pantalla.

    Confirmación al eliminar: Un pequeño confirm() para evitar borrados accidentales (siempre se agradece).

¡Con esto tu gestor ya tiene toda la lógica funcional básica! ¿Hay algo más que quieras pulir?

me podrias dar las media querys para que se adapte correctamente a tablet y celular? Aqui te dejo el css:


CSS:


body{

margin: 0px;

padding: 0px;

font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

font-size: 16px;

background-color: #dcdcdc;

}


header{

background-color: #2563eb;

color: white;

padding: 20px;

text-align: center;

}


.inscripcion-tarea{

border-top: 10px solid #7c3aed;

background-color: white;

padding: 20px;

margin: 50px;

border-radius: 5px;

}


.modulo{

background-color: #F5F5F5;

border-left: 5px solid #10b981;

padding: 30px;

margin: 20px;

border-radius: 5px;

}


label{

display: block;

}


button{

padding: 10px;

background-color: #2563eb;

border-radius: 5px;

color: white;

border: #2563eb;

display: flex;

justify-content: center;

}


button:hover{

background-color: #3b82f6;

}


.contenedor-estadisticas{

display: flex;

justify-content: center;

gap: 20px;

padding: 20px;

margin: 0px 100px 100px 100px;

}


#pendiente{

border-radius: 10px;

border-left: 5px solid #3b82f6;

background-color: white;

padding: 20px 100px 20px 100px;

margin-bottom: 20px;

}


#en-progreso{

border-radius: 10px;

border-left: 5px solid #f59e0b;

background-color: white;

padding: 20px 100px 20px 100px;

margin-bottom: 20px;

}


#completadas{

border-radius: 10px;

border-left: 5px solid #10b981;

background-color: white;

padding: 20px 100px 20px 100px;

margin-bottom: 20px;

}


footer{

background-color: #2563eb;

color: white;

text-align: center;

position: fixed;

bottom: 0;

left: 0;

width: 100%;

height: 50px;

}


a{

color: white;

text-decoration: none;

}

¡Claro que sí! Para que tu diseño sea "responsive", el principal cambio que necesitamos es que el contenedor de las estadísticas pase de ser una fila (row) a una columna (column) cuando el espacio sea pequeño. Además, hay que reducir esos márgenes y paddings tan grandes (de 100px) que en un celular harían que el contenido desaparezca.

Agrega esto al final de tu archivo CSS:
CSS

/* --- TABLETS (Pantallas menores a 1024px) --- */
@media (max-width: 1024px) {
    .contenedor-estadisticas {
        margin: 0 20px 100px 20px; /* Reducimos márgenes laterales */
        gap: 15px;
    }

    #pendiente, #en-progreso, #completadas {
        padding: 20px 40px; /* Bajamos el padding exagerado de 100px */
    }
}

/* --- CELULARES (Pantallas menores a 768px) --- */
@media (max-width: 768px) {
    header h1 {
        font-size: 1.5rem;
    }

    .inscripcion-tarea {
        margin: 20px; /* Menos margen en el formulario */
    }

    .modulo {
        padding: 20px; /* Inputs más compactos */
        margin: 10px 0;
    }

    .contenedor-estadisticas {
        flex-direction: column; /* ¡Truco clave! Las tarjetas ahora van una debajo de otra */
        margin: 0 20px 80px 20px;
    }

    #pendiente, #en-progreso, #completadas {
        padding: 20px; /* Padding normal para móviles */
        width: auto;   /* Que ocupen el ancho disponible */
    }

    footer {
        font-size: 0.8rem;
        height: auto;
        padding: 10px 0;
    }
    
    /* Ajuste para que el contenido no quede oculto tras el footer fijo */
    body {
        margin-bottom: 70px;
    }
}

¿Qué cambios importantes hicimos?

    flex-direction: column: En el celular, las tres columnas (pendiente, en-progreso, completadas) ya no caben de lado a lado. Al cambiar a column, se apilan verticalmente, lo cual es mucho más cómodo para hacer scroll con el dedo.

    Reducción de Paddings: Tenías padding: 20px 100px. En un celular que mide unos 360px de ancho, tener 100px a cada lado dejaría solo 160px para el texto. Lo bajamos a 20px para aprovechar la pantalla.

    Márgenes externos: El margen de 50px y 100px que tenías en los contenedores se redujo para que las tarjetas lleguen casi hasta el borde del celular, evitando desperdiciar espacio.

    Ajuste del Footer: En móviles, los nombres largos o enlaces pueden romperse, así que bajamos un poco el tamaño de la fuente y ajustamos el margen inferior del cuerpo para que la última tarjeta no quede tapada.

Tip adicional: Asegúrate de tener esta etiqueta en el <head> de tu HTML (veo que ya la tienes, pero confírmala):
<meta name="viewport" content="width=device-width, initial-scale=1.0">. Sin ella, las Media Queries a veces no se activan correctamente en dispositivos reales.

otra consulta, como puedo hacer que a la caja de la descripcion no se le pueda cambiar el tamaño y que solo tenga un tamaño estandar que se ajuste a las resoluciones? Ojala sea un tamaño que ocupe casi todo su div pero que tenga margenes claro

Es muy común que el textarea por defecto permita estirarlo, lo cual a veces rompe todo el diseño que tanto te costó centrar. Para arreglarlo, solo necesitas un par de propiedades en CSS.

Aquí tienes cómo configurarlo para que sea responsivo, ocupe el ancho disponible y no se pueda redimensionar manualmente:
El CSS para tu descripción

Busca tu selector #descripcion (o añádelo si no lo tienes) y aplica esto:
CSS

#descripcion {
    resize: none;          /* ¡Esta es la clave! Quita el tirador de la esquina */
    width: 100%;           /* Ocupa el 100% del ancho de su contenedor padre */
    box-sizing: border-box; /* Asegura que el padding no "infle" el ancho y lo saque del div */
    min-height: 100px;     /* Un tamaño estándar para que se vea cómodo */
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 10px;         /* Espacio interno para que el texto no toque los bordes */
    display: block;        /* Ayuda a que respete mejor los márgenes */
}

¿Por qué esto soluciona tu problema?

    resize: none;: Elimina por completo la capacidad del usuario de arrastrar la esquina del cuadro de texto.

    width: 100% + box-sizing: border-box;: Esta combinación es vital. Al poner el ancho al 100%, la caja ocupará todo el espacio de su contenedor padre (el .modulo que ya tiene sus propios márgenes). El border-box evita que, al añadirle padding o bordes, la caja se vuelva más ancha que el 100% y se desborde.

    Ajuste por resolución: Como el ancho es porcentual (100%), cuando la pantalla se haga pequeña (celular) o grande (PC), la caja se encogerá o estirará automáticamente junto con el contenedor .modulo.

Un ajuste en tu clase .modulo

Como tu clase .modulo ya tiene un padding: 30px;, la descripción se verá centrada y con márgenes naturales automáticamente gracias al width: 100%. Solo asegúrate de que el .modulo también tenga el box-sizing:
CSS

.modulo {
    box-sizing: border-box; /* Siempre es buena práctica tener esto */
    background-color: #F5F5F5;
    border-left: 5px solid #10b981;
    padding: 30px;
    margin: 20px;
    border-radius: 5px;
}

¿Con esto queda ya el formulario como lo tenías en mente?

quedo bueno pero no ocupa todo el ancho del div en el que está.

Es muy probable que esto esté pasando por la forma en que los navegadores tratan a los elementos de formulario (como textarea o select) por defecto, o porque el contenedor padre tiene un padding muy grande que "empuja" la caja hacia adentro.

Para que ocupe todo el ancho disponible de su contenedor .modulo, aplica estos ajustes en tu CSS:
1. Forzar el ancho en el textarea

Asegúrate de que tu selector se vea así. El display: block es clave aquí porque, por defecto, los campos de texto actúan como elementos de línea (inline) y a veces ignoran el ancho total.
CSS

#descripcion {
    resize: none;
    width: 100%;           /* Ocupa el 100% del espacio interno del padre */
    display: block;        /* Elimina comportamientos de línea */
    box-sizing: border-box; /* Fundamental: incluye el padding en el cálculo del 100% */
    min-height: 100px;
    /* Tus otros estilos (border, radius, etc.) */
}

2. Revisa el contenedor .modulo

En tu CSS actual, la clase .modulo tiene un padding: 30px;. Esto significa que la descripción sí está ocupando todo el ancho posible, pero se detiene 30px antes de llegar a los bordes del div gris.

Si quieres que la caja de texto se vea más grande y llegue más cerca de los bordes, reduce el padding del padre:
CSS

.modulo {
    background-color: #F5F5F5;
    border-left: 5px solid #10b981;
    padding: 15px; /* Bajamos de 30px a 15px */
    margin: 20px;
    border-radius: 5px;
    box-sizing: border-box; 
}

¿Por qué a veces parece que "falta un trozo"?

Si después de poner width: 100% todavía ves que le falta un pedazo para llegar al borde derecho, es casi seguro que falta la propiedad box-sizing: border-box;.

    Sin box-sizing: Si pones width: 100% + padding: 10px, el ancho total real es 100% + 20px. Esto hace que la caja se desborde o que el navegador la renderice mal.

    Con box-sizing: border-box: El navegador mete el padding dentro del 100%. La caja llegará exactamente al borde del contenedor.

Tip para que todo el formulario se vea uniforme

Te recomiendo aplicar el mismo ancho a tu select y a tu input de fecha, para que no se vean unos más cortos que otros:
CSS

#descripcion, 
#prioridad, 
#fecha {
    width: 100%;
    box-sizing: border-box;
    display: block;
    margin-top: 5px; /* Espacio entre el label y la caja */
}

¿Con el width: 100% y el box-sizing ya se estiró hasta donde querías?

ahora generame un logo para una pagina de manejo de tareas

Aquí tienes varias opciones de logos diseñados específicamente para una página de manejo de tareas como la que estás construyendo. He creado tres estilos diferentes para que elijas el que mejor se adapte a la personalidad de tu web:
Opción 1: Moderno y Minimalista (Estilo App Tech)

Este logo combina los elementos clave: un "check" de tarea completada que forma una "T" estilizada y líneas que sugieren progreso y orden. Es ideal si buscas una imagen limpia, profesional y muy actual. Los colores azul y verde transmiten confianza y éxito.

Opción 2: Claro y Directo (Enfoque en Productividad)

Este diseño es muy legible y amigable. Utiliza una lista de tareas y un lápiz para dejar claro al instante qué hace la página. El círculo verde brillante alrededor del "check" resalta la sensación de logro. Es un logo que transmite claridad y facilidad de uso.

Opción 3: Corporativo Profesional (Para Equipos y Proyectos)

Si tu página va enfocada a un uso más empresarial o de gestión de proyectos complejos, este logo es el adecuado. Muestra una estructura más sólida, con un hexágono que sugiere estabilidad e iconos internos que representan la planificación, el progreso y la meta final. Los tonos azules le dan un aire serio y confiable.

¿Cómo usarlos?
Puedes descargar la imagen que más te guste, recortar el cuadrado del logo y usarlo en tu <header>. Si tienes conocimientos básicos de edición, puedes incluso separar el icono del texto para adaptarlo mejor a tu diseño actual.

del primer logo, podrias darme solamente el logo sin las letras 