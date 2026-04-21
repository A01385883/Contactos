import { useState } from "react";
import Formulario from "./Components/Formulario";
import Contacto from "./Components/Contacto"
import "./App.css"

function App() {
  const [contactos, setContactos] = useState([]);

  const agregarContacto = (nuevo) => {
    setContactos([...contactos, nuevo]);
  };

  const eliminarContacto = (id) => {
    setContactos(contactos.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h1>Lista de Contactos</h1>

      <Formulario onAgregar={agregarContacto} />

      <p>Total: {contactos.length}</p>

      {contactos.map((c) => (
        <Contacto
          key={c.id}
          {...c}
          onEliminar={eliminarContacto}
        />
      ))}
    </div>
  );
}

export default App;