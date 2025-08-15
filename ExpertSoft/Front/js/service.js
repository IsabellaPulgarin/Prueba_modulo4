

// funcion para hacer peticion GET a una url
export async function get(url) {
  try {
    // hago fetch a la url
    const response = await fetch(url);
    // convierto la respuesta a json
    const data = await response.json();
    // retorno los datos
    return data
  } catch (error) {
    // muestro error en consola si falla
    console.error("Error en GET:", error);
  }
}

// funcion para hacer peticion POST
export async function post(url,body) {
  try {
    // hago fetch con metodo POST y envio el body en formato json
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body) 
    });
    // si la respuesta es ok muestro alerta y retorno los datos
    if (response.ok) {
        const data = await response.json();
        alert(`Creado Exitosamente: ${data.mensaje}`);
        return data;
    } else {
        // si no es ok muestro alerta de error
        alert("Error al crear");
    }
  } catch (error) {
    // muestro error en consola si falla
    console.error("Error en POST:", error);
  }
}

// funcion para actualizar datos con PUT
export async function update(url, id, body) {
  try {
    // hago fetch con metodo PUT y envio el body
    const response = await fetch(`${url}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body) // body debe ser un objeto como { title, body, userId }
    });

    // convierto la respuesta a json y la muestro en consola
    const data = await response.json();
    console.log("PUT actualizado:", data);
    // retorno los datos
    return data;
  } catch (error) {
    // muestro error en consola si falla
    console.error("Error en PUT:", error);
    throw error;
  }
}

// funcion para eliminar recurso con DELETE
export async function deletes(url, id) {
  try {
    // hago fetch con metodo DELETE
    const response = await fetch(`${url}/${id}`, {
      method: "DELETE"
    });

    // si la respuesta es ok muestro mensaje y retorno true
    if (response.ok) {
      console.log("DELETE: recurso eliminado correctamente");
      return true;
    } else {
      // si no es ok muestro error y retorno false
      console.error("Error al eliminar");
      return false;
    }
  } catch (error) {
    // muestro error en consola si falla
    console.error("Error en DELETE:", error);
    throw error;
  }
}