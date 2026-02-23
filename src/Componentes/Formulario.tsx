import Inputs from "./Inputs";
import { useFormulario } from "../hooks/UseFormulario";

const Formulario: React.FC = () => {
    const {
        form,
        handleChange,
        handleEnviar,
        enviado
    } = useFormulario();

    return (
        <main className="bg-gray-400 min-h-screen flex flex-col items-center justify-center">
            <div className="bg-white flex flex-col items-center justify-center p-16 space-y-5 rounded-2xl shadow-2xl">
                <header>
                    <h1 className="font-black text-2xl text-blue-900 rounded-sm">Formulario de Contacto</h1>
                </header>

                <section className="flex flex-col space-y-2">
                    <Inputs
                        label="Nombre Completo"
                        value={form.nombre}
                        placeholder="Marlon Alexander Martinez"
                        onChange={(value) => handleChange("nombre", value)}
                        className="w-xs h-9 border-b"
                    ></Inputs>

                    <Inputs
                        label="Email"
                        value={form.email}
                        placeholder="usuario@gmail.com"
                        onChange={(value) => handleChange("email", value)}
                        className="w-xs h-9 border-b"
                    ></Inputs>

                    <Inputs
                        label="Mensaje"
                        value={form.mensaje}
                        placeholder="Escribe tu consulta"
                        onChange={(value) => handleChange("mensaje", value)}
                        multiline={true} 
                        className="w-xs h-40 rounded-lg border resize-none overflow-y-auto"
                    ></Inputs>

                </section>

                <div>
                    <button className="bg-green-600 py-3 px-35 text-white font-bold rounded-sm hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed" onClick={handleEnviar}>Enviar</button>
                </div>
                {enviado && (
                    <h1>Gracias por su mensaje 😃</h1>
                )}
            </div>
        </main>
    )
};


export default Formulario;