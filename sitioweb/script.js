// Inicio dinámico
const mensaje = document.getElementById("mensaje-dinamico");
if(mensaje){
  const fecha = new Date();
  mensaje.textContent = `Hoy es ${fecha.toLocaleDateString()}. ¡Felices compras!`;
}

// Registro
const checkTerminos = document.getElementById("terminos");
const btnRegistro = document.getElementById("btnRegistro");
if(checkTerminos && btnRegistro){
  checkTerminos.addEventListener("change", ()=>{
    btnRegistro.disabled = !checkTerminos.checked;
  });
}

// Quiénes somos
const btnVerMas = document.getElementById("btnVerMas");
const extraInfo = document.getElementById("extraInfo");
if(btnVerMas && extraInfo){
  btnVerMas.addEventListener("click", ()=>{
    if(extraInfo.style.display === "none"){
      extraInfo.style.display = "block";
      btnVerMas.textContent = "Ver menos";
    } else {
      extraInfo.style.display = "none";
      btnVerMas.textContent = "Ver más";
    }
  });
}

// Catálogo - carrito ficticio
let contador = 0;
const btns = document.querySelectorAll(".btnCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
btns.forEach(boton=>{
  boton.addEventListener("click", ()=>{
    contador++;
    if(contadorCarrito){
      contadorCarrito.textContent = `Carrito: ${contador} productos`;
    }
  });
});

// Carrito
function calcularTotal(){
  let total = 0;
  document.querySelectorAll("#tablaCarrito tr").forEach((fila, i)=>{
    if(i===0) return;
    const cantidad = fila.querySelector("input")?.value || 0;
    const precioUnit = fila.querySelector("td[data-precio]")?.getAttribute("data-precio");
    if(precioUnit){
      total += cantidad * parseInt(precioUnit);
    }
  });
  const totalEl = document.getElementById("total");
  if(totalEl) totalEl.textContent = `Total: $${total}`;
}
const inputsCantidad = document.querySelectorAll("#tablaCarrito input");
inputsCantidad.forEach(input=>{
  input.addEventListener("input", calcularTotal);
});
calcularTotal();

// Búsqueda
const formBusqueda = document.getElementById("formBusqueda");
const resultados = document.getElementById("resultados");
if(formBusqueda && resultados){
  formBusqueda.addEventListener("submit", e=>{
    e.preventDefault();
    const texto = document.getElementById("busqueda").value;
    resultados.innerHTML = `<p>Resultados para la búsqueda de <b>${texto}</b></p>
      <ul>
        <li>Producto 1</li>
        <li>Producto 2</li>
        <li>Producto 3</li>
      </ul>`;
  });
}

<nav>
  <ul>
    <li><a href="index.html">Inicio</a></li>
    <li><a href="registro/registro.html">Registro</a></li>
    <li><a href="quienes-somos/quienes-somos.html">Quiénes somos</a></li>
    <li><a href="catalogo/catalogo.html">Catálogo</a></li>
    <li><a href="carrito/carrito.html">Carrito</a></li>
    <li><a href="busqueda/busqueda.html">Búsqueda</a></li>
  </ul>
</nav>
