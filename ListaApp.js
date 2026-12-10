const API_ID =
    "AKfycbyq9uI19A6tTh9qC9HbKyBzxnBuYF0r0M9Pd82BUX_FZyWubXL7w2LWMbP5xaFiGM9u";

const API_URL =
    `https://script.google.com/macros/s/${API_ID}/exec`;

const CLIENTE_ID =
    obtenerClienteId();

let tablaRegalos;

/* =======================================================
   CLIENTE
======================================================= */

function obtenerClienteId() {

    let clienteId =
        localStorage.getItem(
            "clienteId"
        );

    if (!clienteId) {

        clienteId =
            crypto.randomUUID();

        localStorage.setItem(
            "clienteId",
            clienteId
        );
    }

    return clienteId;
}

/* =======================================================
   API
======================================================= */

async function obtenerRegalos() {

    const respuesta =
        await fetch(API_URL);

    if (!respuesta.ok) {

        throw new Error(
            "No fue posible cargar los regalos"
        );
    }

    return respuesta.json();
}

async function actualizarEstado(
    id,
    accion
) {

    const parametros =
        new URLSearchParams({

            id,

            accion,

            cliente: CLIENTE_ID

        });

    const respuesta =
        await fetch(
            API_URL,
            {
                method:"POST",
                body:parametros
            }
        );

    if (!respuesta.ok) {

        throw new Error(
            `Error HTTP ${respuesta.status}`
        );
    }

    return respuesta.json();
}

/* =======================================================
   REGLAS
======================================================= */

function puedeCancelar(
    item
) {

    if (item.estado !== 1) {

        return false;
    }

    if (
        item.cliente !==
        CLIENTE_ID
    ) {

        return false;
    }

    const hoy =
        new Date()
            .toISOString()
            .slice(0,10);

    return item.fecha === hoy;
}

/* =======================================================
   EVENTOS
======================================================= */

async function reservar(
    item
) {

    if (
        !confirm(
            "¿Deseas elegir este regalo?"
        )
    ) {
        return;
    }

    try {

        await actualizarEstado(
            item.id,
            "reservar"
        );

        await cargarRegalos();

    }
    catch(error){

        console.error(error);

        alert(
            "No fue posible reservar el regalo."
        );
    }

}

async function cancelar(
    item
) {

    if (
        !confirm(
            "¿Deseas cancelar este regalo?"
        )
    ) {
        return;
    }

    try {

        await actualizarEstado(
            item.id,
            "cancelar"
        );

        await cargarRegalos();

    }
    catch(error){

        console.error(error);

        alert(
            "No fue posible cancelar la reserva."
        );
    }

}

/* =======================================================
   UI
======================================================= */

function crearBoton(
    item
) {

    const boton =
        document.createElement(
            "button"
        );

    if (
        puedeCancelar(item)
    ) {

        boton.className =
            "btn-cancelar";

        boton.textContent =
            "❌ Cancelar";

        boton.addEventListener(
            "click",
            () => cancelar(item)
        );

        return boton;
    }

    if (
        item.estado === 1
    ) {

        boton.className =
            "btn-ocupado";

        boton.textContent =
            "🚫 Reservado";

        boton.disabled = true;

        return boton;
    }

    boton.className =
        "btn-regalar";

    boton.textContent =
        "🎁 Regalar";

    boton.addEventListener(
        "click",
        () => reservar(item)
    );

    return boton;
}

function crearFila(
    item
) {

    const fila =
        document.createElement(
            "tr"
        );

    if (
        item.estado === 1
    ) {

        fila.classList.add(
            "ocupado"
        );
    }

    const celdaEstado =
        document.createElement(
            "td"
        );

    const celdaRegalo =
        document.createElement(
            "td"
        );

    celdaEstado.appendChild(
        crearBoton(item)
    );

    celdaRegalo.textContent =
        item.regalo;

    if (
        item.estado === 1
    ) {

        celdaRegalo.classList.add(
            "regalo-ocupado"
        );
    }

    fila.append(
        celdaEstado,
        celdaRegalo
    );

    return fila;
}

function renderizarTabla(
    regalos
) {

    tablaRegalos.replaceChildren();

    regalos.forEach(
        regalo => {

            tablaRegalos.appendChild(
                crearFila(
                    regalo
                )
            );

        }
    );
}

/* =======================================================
   CARGA
======================================================= */

async function cargarRegalos() {

    try {

        const regalos =
            await obtenerRegalos();

        renderizarTabla(
            regalos
        );
    }
    catch(error){

        console.error(
            error
        );

        tablaRegalos.replaceChildren();

        const fila =
            document.createElement(
                "tr"
            );

        const celda =
            document.createElement(
                "td"
            );

        celda.colSpan = 2;

        celda.textContent =
            "Error cargando la lista";

        fila.appendChild(
            celda
        );

        tablaRegalos.appendChild(
            fila
        );
    }
}

/* =======================================================
   FONDO
======================================================= */

function crearEstrellas() {

    const contenedor =
        document.getElementById(
            "stars"
        );

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        const estrella =
            document.createElement(
                "div"
            );

        estrella.className =
            "star";

        estrella.textContent =
            "⭐";

        estrella.style.left =
            `${Math.random() * 100}%`;

        estrella.style.top =
            `${Math.random() * 100}%`;

        estrella.style.animationDelay =
            `${Math.random() * 3}s`;

        contenedor.appendChild(
            estrella
        );
    }

}

/* =======================================================
   INICIO
======================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        tablaRegalos =
            document.getElementById(
                "tablaRegalos"
            );

        crearEstrellas();

        cargarRegalos();

    }
);