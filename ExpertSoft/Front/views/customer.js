import { deletes, get, update} from "../js/service.js"; // importo funciones del servicio

export async function customers (){
  const APP_URL = "http://localhost:3000/customers"; // url de la api de clientes
  containerDashboard.innerHTML = `<h2 class="mb-3 text-center">customers</h2>

  <!--moddal para editar notas-->
  <div class="modal fade" id="editModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Editar Cliente</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form id="formEdit">
          <input type="hidden" id="editIdNote">
          <div class="mb-3">
            <label class="form-label">Nombre Cliente</label>
            <input type="text" name="name_customer" id="name_customer" class="form-control" min="1" max="4" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Identificacion</label>
            <input type="text" name="identification" id="identification" class="form-control" min="1" max="72" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Dirección</label>
            <input type="text" name="address" id="address" class="form-control" min="1" max="10" required>
          <div class="mb-3">
          <div class="mb-3">
            <label class="form-label">Numero</label>
            <input type="text" name="phone" id="phone" class="form-control" min="1" max="4" required>
          <div class="mb-3">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" name="email" id="email" class="form-control" required>
          <div class="mb-3">
         
          <button type="submit" class="btn btn-primary">Guardar Cambios</button>
          </form>
        </div>
        </div>
      </div>
      </div>`; // aca pongo el modal para editar customers

  const customers = await get(APP_URL); // traigo las customers de la api
  customers[0].forEach((customer) => {
    
    const card = document.createElement("div"); // creo el div para la card
    card.className = "col";
    card.innerHTML = `
      <div class="card h-100 shadow-sm">
      <div class="card-body">
      <h5 class="card-title">Id Cliente: ${customer.id_customer}</h5>
      <p class="card-text">Nombre: ${customer.name_customer}</p>
      <p class="card-tex text-muted">Identificacion: ${customer.identification}</p>
      <p class="card-tex text-muted">Dirección: ${customer.address}</p>
      <p class="card-tex text-muted">Numero: ${customer.phone}</p>
      <p class="card-tex text-muted">Email: ${customer.email}</p>

     
         
        <button class="btn btn-warning btn-edit">Editar</button>
        <button class="btn btn-danger btn-delete" id="${customer.id_customer}">Eliminar</button>
    
      
      </div>
    </div>
      `; // aca armo la card con los datos de la customer
    containerDashboard.appendChild(card); // agrego la card al dashboard
    const Id = customer.id_customer; // guardo el id de la customer
    

    //-----------------------------------eliminar btn-------------------------
    const deleteButtons = card.querySelectorAll(".btn-delete"); // busco el boton eliminar

    deleteButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const confirmDelete = confirm("¿Estás seguro de eliminar este cliente?"); // confirmo si quiere eliminar
        if (!confirmDelete) return;

        const eliminado = await deletes(APP_URL, Id); // llamo a la funcion para eliminar
        if (!eliminado) {
          window.location.hash = "#/customers"; // recargo la vista de customers
        }
        
      });
    });

    //-----------------------------------editar btn-------------------------
    const editButtons = card.querySelectorAll(".btn-edit"); // busco el boton editar

    editButtons.forEach((button) => {
      button.addEventListener("click", async () => {

        // abro el modal de bootstrap
        const editModal = new bootstrap.Modal(document.getElementById("editModal"));
        editModal.show();

        
        name_customer.value = customer.name_customer;
        identification.value = customer.identification;
        address.value = customer.address;
        phone.value = customer.phone;
        email.value =customer.email;
        

        const formEdit = document.getElementById("formEdit"); // agarro el form del modal

        formEdit.addEventListener("submit", async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target); // agarro los datos del form
          const data = Object.fromEntries(formData.entries());
          
          
          update(APP_URL,Id,data) // llamo a la funcion para actualizar el customer
          // aca actualizo el customer con funcion PUT
           

          alert("Nota actualizada correctamente");
          formEdit.reset()
          // cierro el modal
          const editModal = bootstrap.Modal.getInstance(document.getElementById("editModal"));
          editModal.hide();

          
        });
      });
    });
  });


  
}