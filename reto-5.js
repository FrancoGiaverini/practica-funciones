function secreto () {
   let clave = "1234";
   return clave;
}

console.log(secreto());
console.log(clave);

/*Este error aparece"reto-5.js:7 Uncaught ReferenceError: clave is not defined
    at reto-5.js:7:13" Ocurre  porque la variable "clave" fue creada dentro de la función.
Las variables locales solo existen dentro de la función donde fueron declaradas.*/