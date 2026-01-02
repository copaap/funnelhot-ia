"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Assistant } from "@/types/assistant"
import { getAssistants, saveAssistants } from "@/lib/storage"
import { responses } from "@/data/chatResponses"

export default function TrainingPage() {
  const params = useParams()
  const id = Array.isArray(params.id) ? params.id[0] : params.id

  const [assistant, setAssistant] = useState<Assistant | null>(null)
  const [rules, setRules] = useState("")
  const [loading, setLoading] = useState(true)

  const [messages, setMessages] = useState<
  { from: "user" | "assistant"; text: string }[]
  >([])

   const [input, setInput] = useState("")
   const [thinking, setThinking] = useState(false)


  useEffect(() => {
    if (!id) return

    const assistants = getAssistants()
    const found = assistants.find(a => a.id === id)

    if (found) {
      setAssistant(found)
      setRules(found.rules || "")
    }

    setLoading(false)
  }, [id])

  if (loading) return <p className="p-6">Cargando...</p>
  if (!assistant) return <p className="p-6">Asistente no encontrado</p>

  return (
    <main className="p-6 space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-bold">{assistant.name}</h1>
        <p className="text-sm text-gray-600">
          {assistant.language} · {assistant.tone}
        </p>
      </header>

      {/* Entrenamiento */}
      <section>
        <h2 className="font-semibold mb-2">Entrenamiento</h2>

        <textarea
          value={rules}
          onChange={e => setRules(e.target.value)}
          className="w-full border rounded p-3 min-h-[120px]"
          placeholder="Escribe las reglas del asistente..."
        />

        <button
          onClick={() => {
            const updated = getAssistants().map(a =>
              a.id === assistant.id ? { ...a, rules } : a
            )
            saveAssistants(updated)
            alert("Entrenamiento guardado")
          }}
          className="mt-3 bg-black text-white px-4 py-2 rounded"
        >
          Guardar entrenamiento
        </button>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Chat simulado</h2>
              
        <div className="border rounded p-3 min-h-[180px] space-y-2">
          {messages.map((m, i) => (
            <p
              key={i}
              className={m.from === "user" ? "text-right" : "text-left"}
            >
              <strong>
                {m.from === "user" ? "Tú" : assistant.name}:
              </strong>{" "}
              {m.text}
            </p>
          ))}
          {thinking && <p>Escribiendo...</p>}
        </div>
          
        <div className="flex gap-2 mt-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 border rounded p-2"
            placeholder="Escribe un mensaje"
          />
      
          <button
            onClick={() => {
              if (!input) return
            
              setMessages(prev => [
                ...prev,
                { from: "user", text: input }
              ])
              setInput("")
              setThinking(true)
            
              setTimeout(() => {
                const random =
                  responses[Math.floor(Math.random() * responses.length)]
              
                setMessages(prev => [
                  ...prev,
                  { from: "assistant", text: random }
                ])
                setThinking(false)
              }, 1500)
            }}
            className="bg-black text-white px-4 px-4 rounded"
          >
            Enviar
          </button>
        </div>
          
        <button
          onClick={() => setMessages([])}
          className="text-sm underline mt-2"
        >
          Reiniciar conversación
        </button>
      </section>

    </main>
  )
}
