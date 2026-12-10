const API = "AKfycbyq9uI19A6tTh9qC9HbKyBzxnBuYF0r0M9Pd82BUX_FZyWubXL7w2LWMbP5xaFiGM9u"
let APIUrl = "https://script.google.com/macros/s/"+API+"/exec";
async function regalar(id){

    if(!confirm(
        "¿Deseas elegir este regalo?"
    )){
        return;
    }

    await fetch(APIUrl,{
        method:"POST",
        body:JSON.stringify({
            id:id,
            estado:1
        })
    });

    cargarRegalos();
}


async function cargarRegalos() {

    try {

        const respuesta = await fetch(APIUrl);

        const datos = await respuesta.json();

        let html = "";
        datos.forEach(item => {

            const ocupado = item.estado == 1;

            html += `
            <tr class="${ocupado ? 'ocupado' : ''}">

                <td>

                    ${
                        ocupado
                        ? `<span class="estado-ocupado">✅ Ocupado</span>`
                        : `<button
                                class="btn-regalar"
                                onclick="regalar(${item.id})">
                                🎁 Regalar
                        </button>`
                    }

                </td>

                <td class="${ocupado ? 'regalo-ocupado' : ''}">
                    ${item.regalo}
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