import { useState } from 'react';

function Formulario({ onAgregar }) {

const [nombre, setNombre] = useState("");
const [telefono, setTelefono] = useState("");
const [categoria, setCategoria] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();

    if (nombre.trim() === "") return;

    const nuevoContacto = {
        id: Date.now(),
        nombre,
        telefono,
        categoria,
    };
    onAgregar(nuevoContacto);
    setNombre("");
    setTelefono("");
    setCategoria("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input a
            type='text'
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
        />
         <input
        type="text"
        placeholder="Telefono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="">Selecciona categoría</option>
        <option value="familia">Familia</option>
        <option value="amigos">Amigos</option>
        <option value="trabajo">Trabajo</option>
      </select>

      <button type="submit">Agregar</button>
    </form>
  );
}

export default Formulario;