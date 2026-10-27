/* dispara alerta con instrucciones al dar click */
document.getElementById('how-it-works').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Busca a tus Amigos y reparte a través de nuestra página abrazos a todos.');
});

/* funcion para incrementar el contador de abrazos */
function incrementHugs(elementId) {
    const countElement = document.getElementById(elementId);
    let currentHugs = parseInt(countElement.innerText, 10);
    currentHugs += 1;
    countElement.innerText = currentHugs;
}

/* esconde la barra de cookies al apretar aceptar */
document.getElementById('accept-cookies-btn').addEventListener('click', function() {
    const cookieBanner = document.getElementById('cookie-banner');
    cookieBanner.style.display = 'none';
});