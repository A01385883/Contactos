function Contacto({ id, nombre, telefono, categoria, onEliminar }) {
  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <p>{telefono}</p>
      <p>{categoria}</p>

      <button onClick={() => onEliminar(id)}>
        Eliminar
      </button>
    </div>
  );
}

export default Contacto;