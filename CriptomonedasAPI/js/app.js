document.addEventListener('DOMContentLoaded', () => {
    obtenerCriptos();

    const formulario = document.querySelector('#formulario');
    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        if (comprobacion()) {
            obtenerDatos();
        }
    });
});

const moneda = document.querySelector('#moneda');
const cripto = document.querySelector('#criptomonedas');
const resultadoDiv = document.querySelector('#resultado');

async function obtenerCriptos() {
    const urlCriptos = 'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=10&tsym=USD';
    try {
        const respuesta = await fetch(urlCriptos);
        const resultado = await respuesta.json();
        console.log(resultado);

        resultado.Data.forEach(criptoData => {
            const { Name, FullName } = criptoData.CoinInfo;
            const opcion = document.createElement('option');
            opcion.value = Name;
            opcion.textContent = FullName;
            cripto.appendChild(opcion);
        });

    } catch (error) {
        console.log("Error al obtener criptomonedas:", error);
    }
}

function comprobacion() {
    if (moneda.value === "" || cripto.value === "") {
        mostrarError("AMBOS CAMPOS SON OBLIGATORIOS");
        return false;
    }
    return true;
}

function mostrarError(mensaje) {
    const errorExistente = document.querySelector('.error');
    if (errorExistente) return;

    const nuevoElemento = document.createElement("div");
    nuevoElemento.textContent = mensaje;
    nuevoElemento.classList.add('error', 'mt-10');

    resultadoDiv.insertAdjacentElement('afterend', nuevoElemento);

    setTimeout(() => {
        nuevoElemento.remove();
    }, 3000);
}

async function obtenerDatos() {
    const urlDatos = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cripto.value}&tsyms=${moneda.value}`;
    try {
        const respuesta = await fetch(urlDatos);
        const resultado = await respuesta.json();
        const datos = resultado.DISPLAY[cripto.value][moneda.value];
        console.log(resultado);
        mostrarResultado(datos);
    } catch (error) {
        console.log("Error al obtener datos:", error);
    }
}

function mostrarResultado(datos) {
    resultadoDiv.innerHTML = `
        <p><strong>Precio:</strong> ${datos.PRICE}</p>
        <p><strong>Máximo del día:</strong> ${datos.HIGHDAY}</p>
        <p><strong>Mínimo del día:</strong> ${datos.LOWDAY}</p>
        <p><strong>Variación últimas 24h:</strong> ${datos.CHANGEPCT24HOUR}%</p>
        <p><strong>Última actualización:</strong> ${datos.LASTUPDATE}</p>
    `;
}