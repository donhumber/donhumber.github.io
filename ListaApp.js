const API = "AKfycbyq9uI19A6tTh9qC9HbKyBzxnBuYF0r0M9Pd82BUX_FZyWubXL7w2LWMbP5xaFiGM9u"
let APIUrl = "https://script.google.com/macros/s/"+API+"/exec";
async function cargarRegalos() {

    try {

        const respuesta = await fetch(APIUrl);

        const datos = await respuesta.json();

        let html = "";

        datos.forEach(regalo => {

            const reservado =
                regalo.estado == 1;

            html += `
            <tr class="${reservado ? 'ocupado' : ''}">

                <td>
                    <div class="regalar">

                        <input
                            class="check"
                            type="checkbox"
                            disabled
                            ${reservado ? 'checked' : ''}
                        >

                        🎁 Regalar

                    </div>
                </td>

                <td class="${reservado ? 'reservado' : ''}">

                    ${regalo.regalo}

                </td>

            </tr>
            `;
        });

        document.getElementById(
            "tablaRegalos"
        ).innerHTML = html;

    }
    catch(error){

        console.error(error);

        document.getElementById(
            "tablaRegalos"
        ).innerHTML = `
            <tr>
                <td colspan="2">
                    Error cargando la lista
                </td>
            </tr>
        `;
    }
}

cargarRegalos();