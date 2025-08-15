import express from 'express';
export const router_customers = express.Router()

router_customers.get("/", async (req, res) => {
    try {
        let result = await req.app.locals.connection.query("select * from customers ");
        return res.json(result);
    } catch (error) {
        res.status().json({error : 'error'})
    }
});

router_customers.post("/", async (req, res) => {
  const { name_customer,identification,address,phone,email} = req.body;
  try {
    const result = await req.app.locals.connection.query(
      'INSERT INTO customers (name_customer,identification,address,phone,email) VALUES (?,?,?,?,?)',
      [name_customer,identification,address,phone,email]
    );
    res.status(201).json({mensaje: 'customers created'});
  } catch (error) {
    res.status(500).json({ error: 'Error creating customer' });
  }
});

router_customers.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [resultado] = await req.app.locals.connection.query(
      "DELETE FROM customers WHERE id_customer = ?",
      [id]
    );

    res.json({ mensaje: "Successfully deleted client" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting client" });
  }
});

router_customers.put("/:id", async (req, res) => {
  const { name_customer,identification,address,phone,email } = req.body;
  const { id } = req.params;

  try {
    const [resultado] = await req.app.locals.connection.query(
      "UPDATE customers SET name_customer = ?,identification = ?,address = ?,phone = ?,email = ? WHERE id_customer = ?",
      [name_customer,identification,address,phone,email, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: "Client not found" });
    }

    res.json({ mensaje: "Successfully updated client" });
  } catch (err) {
    res.status(500).json({ error: "Error updating client" });
  }
});