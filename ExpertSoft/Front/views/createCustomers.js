import { post } from "../js/service.js";

export function createCustomer() {
    containerDashboard.innerHTML = `
    <div class="container d-flex justify-content-center align-items-center w-100 h-100">
            <div class="card shadow p-4" style="width: 100%; max-width: 600px;">
            <div class="text-center mb-4">

                <h2 class="fw-bold">Nuevo Cliente</h2>
            </div>
            <h5 class="mb-3">Ingresa los datos.</h5>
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
    `;
    
    const APP_URL = "http://localhost:3000/customers"
    const formEdit = document.getElementById("formEdit");
    
                    formEdit.addEventListener("submit", async (e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target);
                        const data = Object.fromEntries(formData.entries());
                        if (data.name_customer.trim() == "") {
                            alert("El campo de nombre no puede estar vacio");
                            return;
                        }
                        if (data.identification.trim() == "") {
                            alert("El campo de identificacion  no puede estar vacio");
                            return;
                        }
                        if (data.address.trim() == "") {
                            alert("El campo de dirección no puede estar vacio");
                            return;
                        }if (data.phone.trim() == "") {
                            alert("El campo de numero no puede estar vacio");
                            return;
                        }if (data.email.trim() == "") {
                            alert("El campo de email no puede estar vacio");
                            return;
                        }



                        post(APP_URL,data);
                    });
    

    

}
