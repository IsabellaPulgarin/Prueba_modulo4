import { createCustomer } from "../views/createCustomers.js";
import { customers } from "../views/customer.js";
import { insertarCSV } from "../views/insertCSV.js";

 //routes SPA
export const routes = {
 
    "#/createCustomer": createCustomer,
    "#/customers": customers,
    "#/insertCSV":insertarCSV
   
};
