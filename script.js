
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const msg=form.querySelector('[data-message]');if(msg)msg.textContent='Спасибо! Заявка заполнена в демонстрационном режиме. Отправка на сервер не выполняется.';form.reset()}));
