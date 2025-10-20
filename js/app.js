//Objeto persona
const persona = {
    nombre: "Daniel",
    edad: 19,
    Pais: "México",
    hobbies: ["Escuchar música", "Leer", "Jugar videojuegos"]

};

//Convertir el objeto persona a JSON
const personaJSON = JSON.stringify(persona);
console.log("Objeto convertido: ",personaJSON);

const resultado = document.querySelector('.resultado');
resultado.innerHTML = "Nombre: " + persona.nombre + 
                        "<br>Edad: " + persona.edad + 
                        "<br>Hobbies: " + persona.hobbies.join(", ");
