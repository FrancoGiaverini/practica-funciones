function crearTarjeta(nombre, cargo) {
    function formatear() {
        return `${nombre} — ${cargo}`;
    }

    return formatear();
}
console.log(crearTarjeta('Diego', 'Desarrollador')());
formatear();