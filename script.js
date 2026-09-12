// ============================================
// ANO AUTOMÁTICO
// ============================================

const year = document.getElementById("current-year");

if (year) {
    year.textContent = new Date().getFullYear();
}



// ============================================
// ANIMAÇÃO DE ENTRADA
// ============================================

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.10
            }

        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}



// ============================================
// HERO
// ============================================

window.addEventListener("load", () => {

    const hero =
        document.querySelector(".hero");

    if (!hero) {
        return;
    }

    setTimeout(() => {

        hero.classList.add("visible");

    }, 120);

});



// ============================================
// FORMULÁRIO
// ============================================

const quoteForm =
    document.getElementById("quoteForm");


if (quoteForm) {

    quoteForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const project =
                document.getElementById("project").value;

            const quantity =
                document.getElementById("quantity").value;

            const message =
                document.getElementById("message").value.trim();


            const subject =
                `Solicitação de orçamento - ${name}`;


            const body = `Olá, VOLTZ3D!

Gostaria de solicitar um orçamento.

Nome: ${name}
E-mail: ${email}
Tipo de projeto: ${project}
Quantidade: ${quantity}

Descrição do projeto:
${message}`;


            const destination =
                "contato.voltz3d@gmail.com";


            window.location.href =
                `mailto:${destination}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;

        }
    );

}