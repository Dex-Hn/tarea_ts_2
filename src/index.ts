import { ContactList } from "./models/ContactList";
import { ContactView } from "./view/ContactView";
import { ContactController } from "./controllers/ContactController";

const contactList = new ContactList();
const contactView = new ContactView();
const contactController = new ContactController(contactList, contactView);

// 1. Mostrar Lista Inicial (vacía)
contactController.showContacts();

// 2. Agregar 2 nuevos contactos
contactController.add('Juan Perez', 'juan.perez@example.com', '1234-5678');
contactController.add('Maria Lopez', 'maria.lopez@example.com', '8765-4321');

// 3. Mostrar Lista Actualizada
contactController.showContacts();

// 4. Eliminar un contacto (por ID)
contactController.remove(1); // Asumiendo que el ID del primer contacto es 1

// 5. Eliminar un contacto que no existe (por ID)
contactController.remove(99); // ID que no existe

// 6. Mostrar Lista Final
contactController.showContacts();

