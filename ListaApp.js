const API =
"https://script.google.com/macros/s/TU_SCRIPT/exec";

async function cargarRegalos() {

    try {

        const respuesta = await fetch(API);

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