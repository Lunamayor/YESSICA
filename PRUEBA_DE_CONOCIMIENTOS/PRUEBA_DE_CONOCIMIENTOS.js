// ps esto es para almacenar productos
let productos = [];
let idCounter = 1; // Contador para IDs automáticos

// aqui es para la función para validar el formulario
function validarFormulario(nombre, precio, categoria) {
    if (!nombre.trim()) {
        alert('El nombre no puede estar vacío.');
        return false;
    }
    if (precio <= 0 || isNaN(precio)) {
        alert('El precio debe ser un número mayor a 0.');
        return false;
    }
    if (!categoria) {
        alert('Debes seleccionar una categoría.');
        return false;
    }
    return true;
}

// esta es la función para renderizar la lista de productos
function renderizarProductos() {
    const lista = document.getElementById('lista-productos');
    lista.innerHTML = ''; // Limpiar lista

    productos.forEach((producto, index) => {
        const li = document.createElement('li');
        li.innerHTML = `ID: ${producto.id}<br>Nombre: ${producto.nombre}<br>Precio: $${producto.precio}<br>Categoría: ${producto.categoria}`;
        lista.appendChild(li);
    });
}

// Event listener para el formulario
document.getElementById('producto-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Evitar envío real

    // Generar ID automático
    const id = idCounter++;

    // Capturar valores
    const nombre = document.getElementById('producto-nombre').value;
    const precio = parseFloat(document.getElementById('producto-precio').value);
    const categoria = document.getElementById('producto-categoria').value;

    // Validar
    if (!validarFormulario(nombre, precio, categoria)) {
        return;
    }

    // Agregar producto
    productos.push({ id, nombre, precio, categoria });

    // Limpiar formulario (excepto ID que se actualiza solo)
    document.getElementById('producto-nombre').value = '';
    document.getElementById('producto-precio').value = '';
    document.getElementById('producto-categoria').value = '';

    // Mostrar ID generado en el campo readonly
    document.getElementById('producto-id').value = idCounter; // Próximo ID

    // Renderizar lista
    renderizarProductos();

    alert('Producto guardado exitosamente.');
});

// Mostrar el próximo ID al cargar la página
document.getElementById('producto-id').value = idCounter;