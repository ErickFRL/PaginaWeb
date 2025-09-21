//1. voy a definir los datos de los proyectos
export let proyectos = [
  {
    id: "landing-page",
    titulo: "Proyecto 1: Landing Page",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "images/landingpage.png",
    enlace: "#"
  },
  {
    id: "clon-blog",
    titulo: "Proyecto 2: Clon de Blog",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "images/webber.png",
    enlace: "#"
  },
  {
    id: "tienda-online",
    titulo: "Proyecto 3: Tienda Online",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "https://www.tienda.sublimaciondrcperu.com/wp-content/uploads/2020/03/tienda-online.jpg",
    enlace: "#"
  }
];

//cargar proyectos desde LocalStorage si existen
if (localStorage.getItem('proyectos')) {
    proyectos = JSON.parse(localStorage.getItem('proyectos'));
    
}
//funcion para guardar proyectos en LocalStorage si existen
export function guardarProyectos() {
    localStorage.setItem('proyectos', JSON.stringify(proyectos));
}
// el resto  del codigo se encarga de mostrar los detalles del un proyecto
document.addEventListener('DOMContentLoaded', function() {
function obtenerParametroURL(nombre){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);

}
const proyectoId = obtenerParametroURL("id");
if (document.getElementById('detalles-proyecto') && proyectoId) {

    const proyectoActual = proyectos.find(proyecto => proyecto.id === proyectoId);
    if (proyectoActual) {

      const projectDetalleContainer = document.getElementById('detalles-proyecto');
      document.getElementById('project-title').textContent = proyectoActual.titulo;
      document.title = proyectoActual.titulo;
      projectDetalleContainer.innerHTML = `

        <div class="card shadow-sm">
          <img src="${proyectoActual.imagen}" class="card-img-top" alt="${proyectoActual.titulo}">
          <div class="card-body">
            <h2 class="card-title text-primary">${proyectoActual.titulo}</h2>
            <p class="card-text">${proyectoActual.descripcion}</p>
            <a href="${proyectoActual.enlace}" class="btn btn-primary">Ver Proyecto</a>
          </div>
        </div>
      `;
    } else {
      const projectDetalleContainer = document.getElementById('detalles-proyecto');
      projectDetalleContainer.innerHTML = `<div class="alert alert-danger" role="alert">Proyecto no encontrado.</div>`;

    }

  }

});