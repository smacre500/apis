const formulario = document.getElementById("formulario");
const boton = document.getElementById("boton");
const contenedorApis = document.getElementById("contenedorApis");
const contenedorUsuario = document.getElementById("contenedorUsuario");
let id = 0;

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;
    id++; 
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: id,
                title: title,
                body: body
            })
        });

        if (!respuesta.ok) {
            throw new error("error en la peticion"); 
        }

        const datos = await respuesta.json(); 
        contenedorUsuario.innerHTML += `
            <div class="usuarios">
                <h3>ID: ${id}</h3>
                <p>Titulo: ${datos.title}</p>
                <p>Body: ${datos.body}</p>
            </div>
        `;

    } catch (error) {
        console.error(error);
        const elementoError = document.getElementById("error");
        if (elementoError) {
            elementoError.textContent = "Error en capa 8: " + error.message; 
        }
    }
});

  // get 

boton.addEventListener("click", obtenerUsuarios);
async function obtenerUsuarios() {
    const url = "https://jsonplaceholder.typicode.com/users";

    try {
        
        const respuesta = await fetch(url);
        console.log(respuesta.status);
        if (!respuesta.ok) {
            throw new Error(`error : ${respuesta.status} en peticion`);
        }

        const usuarios = await respuesta.json();

        contenedorApis.innerHTML = "";
        usuarios.forEach(usuario => {
            contenedorApis.innerHTML += `
                <div class="usuario">
                    <h3>${usuario.name}</h3>
                    <p>Email: ${usuario.email}</p>
                    <p>Compañia: ${usuario.company.name}</p>
                </div>
            `;
        });

    } catch (error) {
         {
        console.error(error);
        const elementoError = document.getElementById("error");
        if (elementoError) {
            elementoError.textContent = "error en capa 8 " + error.message;
        }
    }
    }
}
