
export const Formulario = () => {
    return (
        <>
            <section>
                <p className='tituloFormulario'> Añadir tarea </p>

                <form className="flexContainer">
                    <input type="text" id="tarea" name="tarea" required placeholder="Escribe una tarea" />
                    <input type="text" id="descripcion" name="descripcion" required placeholder="Escribe la descripción" />
                    <button type="submit" className="btn btnFormulario"> Añadir tarea </button>
                </form>

            </section >
        </>
    )
}
