import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
 
      // Componentes de excusas
      
      console.log("Hello Rigo from the console!");
      let who    = ['El perro', 'Mi abuela', 'El cartero', 'Mi pajaro'];
      let action = ['comió', 'orinó', 'aplastó', 'rompió'];
      let what   = ['mi tarea', 'mi teléfono', 'el carro'];
      let when   = ['antes de la clase', 'cuando estaba durmiendo', 'mientras hacia ejercicio', 'durante mi almuerzo', 'mientras estaba jugando'];

      // Generador de excusa
      
      function generarExcusa() {
            let randQuien  = who[Math.floor(Math.random()    * who.length)];
            let randAccion = action[Math.floor(Math.random() * action.length)];
            let randQue    = what[Math.floor(Math.random()   * what.length)];
            let randCuando = when[Math.floor(Math.random()   * when.length)];
            return `${randQuien}  ${randAccion}  ${randQue} ${randCuando}`; 
      }
      let excuseElement = document.querySelector('#excuse');
      excuseElement.innerHTML = generarExcusa();
};
