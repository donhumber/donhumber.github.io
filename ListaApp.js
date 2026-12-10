const API_ID = "AKfycbyq9uI19A6tTh9qC9HbKyBzxnBuYF0r0M9Pd82BUX_FZyWubXL7w2LWMbP5xaFiGM9u";
const API_URL = `https://script.google.com/macros/s/${API_ID}/exec`;




/********************************************************
 * CLIENTE
 ********************************************************/

function obtenerClienteId() {

    let clienteId =
        localStorage.getItem("clienteId");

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

function fechaActual() {

    return new Date()
        .toISOString()
        .split("T")[0];
}

/********************************************************
 * API
 ********************************************************/

async function obtenerRegalos() {

    const respuesta =
        await fetch(API_URL);

    if (!respuesta.ok) {

        throw new Error(
            "No fue posible obtener la lista"
        );
    }

    return await respuesta.json();
}
async function actualizarEstado(
    id,
    accion
) {

    const params =
        new URLSearchParams();

    params.append(
        "id",
        id
    );

    params.append(
        "accion",
        accion
    );

    params.append(
        "cliente",
        obtenerClienteId()
    );

    const respuesta =
        await fetch(
            API_URL,
            {
                method: "POST",
                body: params
            }
        );

    if (!respuesta.ok) {

        throw new Error(
            `Error HTTP ${respuesta.status}`
        );

    }

    return await respuesta.json();

}

/********************************************************
 * REGLAS
 ********************************************************/

function puedeCancelar(item) {
    if (item.estado != 1) {
        return false;
    }
    if (
        item.cliente !==
        obtenerClienteId()
    ) {
        return false;
    }
    return (
        item.fecha ===
        fechaActual()
    );
}

/********************************************************
 * UI
 ********************************************************/
function crearBoton(item) {

    const boton =
        document.createElement(
            "button"
        );

    if (puedeCancelar(item)) {

        boton.className =
            "btn-cancelar";

        boton.textContent =
            "❌ Cancelar";

        boton.addEventListener(
            "click",
            async () => {

                if (
                    !confirm(
                        "¿Deseas cancelar este regalo?"
                    )
                ) {
                    return;
                }

                await actualizarEstado(
                    item.id,
                    "cancelar"
                );

                await cargarRegalos();
            }
        );

        return boton;
    }

    if (item.estado == 1) {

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
        async () => {

            if (
                !confirm(
                    "¿Deseas elegir este regalo?"
                )
            ) {
                return;
            }

            await actualizarEstado(
                item.id,
                "reservar"
            );

            await cargarRegalos();
        }
    );

    return boton;
}

function crearFila(item) {

    const fila =
        document.createElement(
            "tr"
        );

    if (item.estado == 1) {

        fila.classList.add(
            "ocupado"
        );
    }

    const tdEstado =
        document.createElement(
            "td"
        );

    const tdRegalo =
        document.createElement(
            "td"
        );

    tdEstado.appendChild(
        crearBoton(item)
    );

    tdRegalo.textContent =
        item.regalo;

    if (item.estado == 1) {

        tdRegalo.classList.add(
            "regalo-ocupado"
        );
    }

    fila.append(
        tdEstado,
        tdRegalo
    );

    return fila;
}

function renderizarTabla(
    regalos
) {

    const tbody =
        document.getElementById(
            "tablaRegalos"
        );

    tbody.replaceChildren();

    regalos.forEach(
        regalo => {

            tbody.appendChild(
                crearFila(
                    regalo
                )
            );

        }
    );

}

/********************************************************
 * CARGA
 ********************************************************/

async function cargarRegalos() {

    const tbody =
        document.getElementById(
            "tablaRegalos"
        );

    try {

        const regalos =
            await obtenerRegalos();

        renderizarTabla(
            regalos
        );
    }

    catch (error) {

        console.error(
            error
        );

        tbody.replaceChildren();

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

        tbody.appendChild(
            fila
        );

    }

}

/********************************************************
 * INICIO
 ********************************************************/

document.addEventListener(
    "DOMContentLoaded",
    cargarRegalos
);

crearEstrellas();

function crearEstrellas(){

    const sky =
        document.getElementById(
            "stars"
        );

    for(let i=0;i<30;i++){

        const star =
            document.createElement(
                "div"
            );

        star.className =
            "star";

        star.textContent =
            "⭐";

        star.style.left =
            Math.random()*100 + "%";

        star.style.top =
            Math.random()*100 + "%";

        star.style.animationDelay =
            Math.random()*3 + "s";

        sky.appendChild(
            star
        );

    }

}