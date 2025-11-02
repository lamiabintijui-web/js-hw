let btnUp = document.querySelector('.btn_up');
let btnDown = document.querySelector('.btn_down');
let passwordBody = document.querySelector('#pass_toggler');
let passInput = document.querySelector('#password_input');

btnUp.addEventListener('click', () => {
  passInput.type = 'text';
  btnUp.classList.remove('active');
  btnDown.classList.add('active');
});

btnDown.addEventListener('click', () => {
  passInput.type = 'password';
  btnDown.classList.remove('active');
  btnUp.classList.add('active');
});

let sun = document.querySelector('.sun');

let moon = document.querySelector('.moon');

sun.addEventListener('click', function(){
  sun.classList.add('text');
  moon.classList.add('text');
  passwordBody.classList.add('dark_body');
})

moon.addEventListener('click', function(){
  sun.classList.remove('text');
  moon.classList.remove('text');
    passwordBody.classList.remove('dark_body');
})