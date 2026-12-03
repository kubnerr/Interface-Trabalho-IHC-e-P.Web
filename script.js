function carregarNavbar(){
    fetch ("navbar.html")
    .then(resposta => resposta.text())
    .then(html => {
        document.getElementById("navbar").innerHTML = html;
    })
    .catch(erro => {
        console.error("Erro ao carrear a navbar:", erro);
    });
}

carregarNavbar();

function carregarCarousel(){
    fetch ("carousel.html")
    .then(resposta => resposta.text())
    .then(html => {
        document.getElementById("carousel").innerHTML = html;
    })
    .catch(erro => {
        console.error("Erro ao carrear o carrosel:", erro);
    });
}

carregarCarousel();


