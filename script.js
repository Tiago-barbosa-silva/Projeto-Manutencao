let btnContato = document.querySelector('.btn-contato');
let formContato = document.querySelector('.form-contato');
let mascaraForm = document.querySelector('.mascara-form');

btnContato.addEventListener('click', () => {
    formContato.style.left = '50%';
    formContato.style.transform = 'translate(-50%)';
    mascaraForm.style.display = 'block';

})
mascaraForm.addEventListener('click', () => {
    formContato.style.left = '-400px';
    formContato.style.transform = 'translate(0)';
    mascaraForm.style.display = 'none';
})