import { useState, useEffect } from "react";
import type { informacion } from "../Interface/informacion";

export const useFormulario = () => {
    const [form, setForm] = useState<informacion>({
        nombre: "",
        email: "",
        mensaje: ""
    })

    const [enviado, setEnviado] = useState(false);
    const handleChange = (llenado: "nombre" | "email" | "mensaje", value: string) => {
        setForm(prev => ({
            ...prev,
            [llenado]: value
        }))
    }

    const handleEnviar = () => {
        if ((form.nombre == "") || (form.email == "") || (form.mensaje == "")) {
            alert("Formulario Incompleto, Favor verificar Campos")
            return;
        }

        setEnviado(true)
        // En esta funcion se reinicia cada campo
        setForm({ nombre: "", email: "", mensaje: "" });
    };
    useEffect(() => {
        if (enviado) {
            const timer = setTimeout(() => setEnviado(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [enviado]);
    
    return {
        form,
        handleChange,
        handleEnviar,
        enviado
    };

};


