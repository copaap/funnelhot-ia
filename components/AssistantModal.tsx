"use client"
import { useState } from "react"
import { Assistant } from "@/types/assistant"
import { getAssistants, saveAssistants } from "@/lib/storage"
import { useEffect } from "react"

interface Props {
    open: boolean
    onClose: () => void
    assistant?: Assistant | null
}

export default function AssistantModal({open, onClose, assistant}: Props) {

    
    const [step, setStep] = useState(1)
    const [name, setName] = useState("")
    const [language, setLanguage] = useState("")
    const [tone, setTone] = useState("")
    const [error, setError] = useState("")
    const [short, setShort] = useState(0)
    const [medium, setMedium] = useState(0)
    const [long, setLong] = useState(0)
    const [audioEnabled, setAudioEnabled] = useState(false)

    useEffect(() => {
        if (assistant) {
            setName(assistant.name)
            setLanguage(assistant.language)
            setTone(assistant.tone)
            setShort(assistant.responselength.short)
            setMedium(assistant.responselength.medium)
            setLong(assistant.responselength.long)
            setAudioEnabled(assistant.audioEnabled)
        }
    }, [assistant])

    function handleSave() {
        if (short + medium + long !== 100) {
            setError("La suma de los porcentajes debe ser 100")
            return
        }
    
        const current = getAssistants()
    
        if (assistant) {
            const updated = current.map(a =>
                a.id === assistant.id
                    ? {
                        ...a,
                        name,
                        language,
                        tone,
                        responselength: { short, medium, long },
                        audioEnabled,
                    }
                    : a
            )
            saveAssistants(updated)
        } else {
            const newAssistant: Assistant = {
                id: crypto.randomUUID(),
                name,
                language,
                tone,
                responselength: { short, medium, long },
                audioEnabled,
                rules: "",
            }
            saveAssistants([...current, newAssistant])
        }
    
        onClose()
    }
    




    if (!open) return null

    return(
        <div className="fixed inset-0 bg-black/40 flex item-center justify-center z-50">
            <div className="bg-white rounded p-6 w-full max-w-md">
                <h2 className="text-lg font-bold mb-4">Crear asistente</h2>

                {
                    step === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm">Nombre</label>
                                <input
                                    value = {name}
                                    onChange={e => setName(e.target.value)}
                                    className="w-full border p-2 rounded"
                                />
                            </div>
                            <div>
                                <label className="block text-sm">Idioma</label>
                                <select
                                    value = {language}
                                    onChange={e => setLanguage(e.target.value)}
                                    className="w-full border p-2 rounded"
                                >
                                    <option value="">Selecciona</option>
                                    <option>Español</option>
                                    <option>Inglés</option>
                                    <option>Portugués</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm"> Tono </label>
                                <select
                                    value={tone}
                                    onChange={e => setTone(e.target.value)}
                                    className="w-full border p-2 rounded"
                                >
                                    <option value="">Selecciona</option>
                                    <option> Formal </option>
                                    <option> Casual </option>
                                    <option> Profesional </option>
                                    <option> Amigable </option>
                                </select>
                            </div> 
                            {error && <p className="text-red-600 text-sm"> {error} </p>}

                            <button
                                onClick={() => {
                                    if (name.length < 3) {
                                        setError("El nombre debe tener al menos 3 caracteres")
                                        return
                                    }
                                    if(!language || !tone) {
                                        setError("Completa todos los campos")
                                        return
                                    }
                                    setError("")
                                    setStep(2)
                                }}
                                className="bg-black text-white px-4 py-2 rounded"
                            >
                                Siguiente
                            </button>
                        </div>
                    )
                }

                {
                    step === 2 && (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600">
                                Define la longitud de las respuestas (La suma debe ser 100%)
                            </p>

                            <input 
                                type="number"
                                placeholder="Cortas %"
                                value={short}
                                onChange={e => setShort(Number(e.target.value))}
                                className="w-full border p-2 rounded"
                            />
                            <input 
                                type="number"
                                placeholder="Medias %"
                                value={medium}
                                onChange={e => setMedium(Number(e.target.value))}
                                className="w-full border p-2 rounded"
                            />
                            <input 
                                type="number"
                                placeholder="Largas %"
                                value={long}
                                onChange={e => setLong(Number(e.target.value))}
                                className="w-full border p-2 rounded"
                            />

                            <label className="flex items-center gap-2 text-sm">
                                <input 
                                    type="checkbox"
                                    checked={audioEnabled}
                                    onChange={e => setAudioEnabled(e.target.checked)} 
                                />
                                Habilitar respuestas de audio
                            </label>
                            <p className="text-sm text-red-600">Total : {short + medium + long}</p>

                            {error && <p className="text-red-600 text-sm">{error}</p>}

                            <div>
                                <button
                                        onClick={ () => setStep(1)}
                                        className="px-4 py-2 border rounded"
                                    >
                                        Atrás
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="bg-black text-white px-4 py-2 rounded"
                                    >
                                        Guardar
                                    </button>
                            </div>
                        </div>
                    )
                }

                <div className="flex justify-end gap-2 mt-6">
                    <button onClick={onClose} className="px-4 py-2 border rounded"> Cancelar</button>
                </div>
            </div>
        </div>
    )
}