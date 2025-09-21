import { proyectos, guardarProyectos } from './project.js';
//rutas absolutas
//forma local ./...
//ruta definida./
//si quiero llevar el proyecto a otro maquina debo tener ./

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formularioProyectos');
  const responseMessage = document.getElementById('response-message');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const proyectoData = Object.fromEntries(formData.entries());
    proyectoData.activo = form.querySelector('#proyectoActivo').checked;

    proyectos.push(proyectoData);
    guardarProyectos();

    console.log("Nuevo proyecto agregado:", proyectoData);
    console.log("Arreglo de proyectos actualizado:", proyectos);

    responseMessage.innerHTML = `
      <div class="alert alert-success" role="alert">
        ¡Proyecto registrado con éxito!
      </div>`;
    form.reset();

    setTimeout(() => {
      responseMessage.innerHTML = '';
    }, 3000);
  });
});