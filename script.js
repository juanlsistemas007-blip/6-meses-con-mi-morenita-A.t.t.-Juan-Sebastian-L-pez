const inicio =
    document.getElementById("inicio");

const sorpresa =
    document.getElementById("sorpresa");

const abrir =
    document.getElementById("abrir");

const volver =
    document.getElementById("volver");

const corazones =
    document.getElementById("corazones");



/* =========================
   ABRIR SORPRESA
========================= */

abrir.addEventListener(
    "click",
    function () {

        lanzarCorazones();


        inicio.classList.remove(
            "activa"
        );


        setTimeout(
            function () {

                inicio.style.display =
                    "none";


                sorpresa.style.display =
                    "flex";


                setTimeout(
                    function () {

                        sorpresa.classList.add(
                            "activa"
                        );


                        window.scrollTo(
                            0,
                            0
                        );

                    },
                    50
                );

            },
            350
        );

    }
);



/* =========================
   VOLVER
========================= */

volver.addEventListener(
    "click",
    function () {

        sorpresa.classList.remove(
            "activa"
        );


        setTimeout(
            function () {

                sorpresa.style.display =
                    "none";


                inicio.style.display =
                    "flex";


                setTimeout(
                    function () {

                        inicio.classList.add(
                            "activa"
                        );


                        window.scrollTo(
                            0,
                            0
                        );

                    },
                    50
                );

            },
            350
        );

    }
);



/* =========================
   CREAR CORAZÓN
========================= */

function crearCorazon(x, y) {

    const corazon =
        document.createElement(
            "div"
        );


    corazon.className =
        "corazon-flotante";


    const lista = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "💓",
        "💘"

    ];


    corazon.textContent =
        lista[
            Math.floor(
                Math.random() *
                lista.length
            )
        ];


    corazon.style.left =
        x + "px";


    corazon.style.top =
        y + "px";


    corazon.style.animationDuration =
        (
            1.5 +
            Math.random() * 1.5
        ) + "s";


    corazones.appendChild(
        corazon
    );


    setTimeout(
        function () {

            corazon.remove();

        },
        3000
    );

}



/* =========================
   LLUVIA DE CORAZONES
========================= */

function lanzarCorazones() {

    const centroX =
        window.innerWidth / 2;


    const centroY =
        window.innerHeight / 2;


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(
            function () {

                const x =
                    centroX +
                    (
                        Math.random() -
                        0.5
                    ) *
                    window.innerWidth *
                    0.8;


                const y =
                    centroY +
                    (
                        Math.random() -
                        0.5
                    ) *
                    180;


                crearCorazon(
                    x,
                    y
                );

            },
            i * 70
        );

    }

}



/* =========================
   CORAZÓN AL TOCAR
========================= */

document.addEventListener(
    "click",
    function (evento) {

        if (
            evento.target.tagName ===
            "BUTTON"
        ) {

            return;

        }


        crearCorazon(
            evento.clientX,
            evento.clientY
        );

    }
);
