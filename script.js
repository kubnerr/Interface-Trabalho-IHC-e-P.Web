// Carrega a navbar compartilhada em todas as páginas.
document.addEventListener("DOMContentLoaded", function () {
    const elementoNavbar = document.getElementById("navbar");

    if (elementoNavbar) {
        fetch("navbar.html")
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar navbar.html");
                }
                return resposta.text();
            })
            .then(html => {
                elementoNavbar.innerHTML = html;
            })
            .catch(erro => {
                console.error("Erro ao carregar a navbar:", erro);
                elementoNavbar.innerHTML =
                    '<div class="alert alert-warning m-3">Não foi possível carregar o menu. Abra o projeto pelo servidor local (localhost).</div>';
            });
    }
});

function CorrigirQuiz() {

    const gabarito = {
        q1: "a",
        q2: "b",
        q3: "c",
        q4: "a",
        q5: "b",
        q6: "b",
        q7: "b",
        q8: "b",
        q9: "a",
        q10: "c",
        q11: "b"
    };

    let acertos = 0;
    let erros = 0;

    // Verifica se todas as questões foram respondidas
    for (let i = 1; i <= 11; i++) {

        const marcada = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        if (!marcada) {
            alert("Responda todas as questões antes de corrigir!");
            return;
        }
    }

    // Corrige as respostas
    for (let i = 1; i <= 11; i++) {

        const nome = "q" + i;

        const marcada = document.querySelector(
            'input[name="' + nome + '"]:checked'
        );

        const correta = gabarito[nome];

        // Limpa as marcações anteriores
        ["a", "b", "c"].forEach(letra => {

            const alternativa = document.getElementById(
                "alter" + i + letra
            );

            alternativa.classList.remove("correta", "errada");

        });

        // Destaca a alternativa correta
        document.getElementById(
            "alter" + i + correta
        ).classList.add("correta");

        if (marcada.value === correta) {

            acertos++;

        } else {

            erros++;

            // Destaca a alternativa errada
            document.getElementById(
                "alter" + i + marcada.value
            ).classList.add("errada");

        }
    }

    // Calcula a porcentagem de acertos
    const porcentagem = (acertos / 11) * 100;

    let qi;
    let mensagem;
    let classificacao;
    let imagem;

    // Define o resultado de acordo com os acertos
    if (acertos <= 3) {

        qi = 80;
        mensagem = "Continue praticando!";
        classificacao = "Desempenho: iniciante";
        imagem = "villager.png";

    } else if (acertos <= 6) {

        qi = 95;
        mensagem = "Bom esforço!";
        classificacao = "Desempenho: médio";
        imagem = "genio2.jpg";

    } else if (acertos <= 9) {

        qi = 110;
        mensagem = "Muito bem!";
        classificacao = "Desempenho: acima da média";
        imagem = "genio3.jpg";

    } else {

        qi = 125;
        mensagem = "Albert Einstein!";
        classificacao = "Desempenho: excelente";
        imagem = "ricardo.jpg";

    }

    // Atualiza o conteúdo do modal
    document.getElementById("mensagemResultado").textContent =
        mensagem;

    document.getElementById("textoResultado").textContent =
        "Você acertou " + acertos + " de 11 questões e errou " +
        erros + ". (" + porcentagem.toFixed(1) + "% de acertos)";

    document.getElementById("qiResultado").textContent =
        "QI estimado: " + qi;

    document.getElementById("classificacaoResultado").textContent =
        classificacao;

    document.getElementById("imagemResultado").src = imagem;

    // Abre o modal do Bootstrap
    const elementoModal = document.getElementById("modalResultado");

    const modal = bootstrap.Modal.getOrCreateInstance(elementoModal);

    modal.show();

}

