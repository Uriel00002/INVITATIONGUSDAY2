
const mensajeInicial = document.getElementById("mensajeInicial");

const segundoMensaje = document.getElementById("segundoMensaje");

const contenedor = document.getElementById("contenedor");

const invitacion = document.getElementById("invitacion");


// PRIMER MENSAJE: 3 SEGUNDOS

setTimeout(() => {

    // Desaparecer primer mensaje

    mensajeInicial.classList.add("ocultar");


    setTimeout(() => {

        mensajeInicial.style.display = "none";


        // MOSTRAR SEGUNDO MENSAJE

        segundoMensaje.style.display = "flex";

        requestAnimationFrame(() => {
            segundoMensaje.style.opacity = "1";
        });


        // SEGUNDO MENSAJE: 3 SEGUNDOS

        setTimeout(() => {

            // Desaparecer segundo mensaje

            segundoMensaje.classList.add("ocultar");


            setTimeout(() => {

                segundoMensaje.style.display = "none";


                // MOSTRAR TARJETA BLANCA

                contenedor.style.display = "flex";


                // MOSTRAR INVITACIÓN

                requestAnimationFrame(() => {

                    invitacion.style.display = "flex";

                    requestAnimationFrame(() => {
                        invitacion.classList.add("mostrar");
                    });

                });

            }, 600);

        }, 3000);

    }, 600);

}, 3000);

const musica = document.getElementById("musica");

// Reproducir cuando la persona toque la pantalla
document.addEventListener("click", () => {
    musica.play();
}, { once: true });
