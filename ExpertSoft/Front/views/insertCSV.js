// funcion para mostrar el formulario de subir CSV
export function insertarCSV() {
  // agrego el formulario al contenedor principal
  containerDashboard.innerHTML = `
<h1>Subir archivo CSV a una tabla</h1>

  <form id="csvForm">
  <label for="table">Selecciona la tabla:</label>
  <select id="table" name="table" required>
    <option value="customers">Clientes</option>
    <option value="transactions">Transacciónes</option>
    <option value="invoices">Facturas</option>
  </select>

  <br><br>
  <input type="file" id="file" name="file" accept=".csv" required />
  <br><br>
  <button type="submit" class="btn btn-primary">Subir CSV</button>
  </form>

`;
  // agrego el evento submit al formulario
  document.getElementById("csvForm").addEventListener("submit", async (e) => {
    e.preventDefault(); // evito que se recargue la pagina

    // creo el formData para enviar los datos
    const formData = new FormData();
    formData.append("table", document.getElementById("table").value); // agrego la table seleccionada
    formData.append("file", document.getElementById("file").files[0]); // agrego el file

    // hago la peticion al backend para subir el file
    const response = await fetch("http://localhost:3000/frontCSV", {
      method: "POST",
      body: formData,
    });

    // obtengo la respuesta y muestro un mensaje
    const result = await response.json();
    alert(result.mensaje || "Datos cargados");
  });
}