"use client";
import { Assistant } from "@/types/assistant";
import { getAssistants } from "@/lib/storage";
import AssistantModal from "@/components/AssistantModal";
import { useEffect, useState } from "react";
import { saveAssistants } from "@/lib/storage";
import Link from "next/link"


export default function Home() {

  const [openModal, setOpenModal] = useState(false)

  const [assistants, setAssistants ] = useState<Assistant[]>([])
  const [loading, setLoading] = useState(true)

  const [editing, setEditing] = useState<Assistant | null>(null)

  useEffect(() => {
    const data = getAssistants()
    setAssistants(data)
    setLoading(false)
  }, [])

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "¿Estás seguro de que quieres eliminar este asistente?"
    )
    if (!confirmed) return
    const updated = assistants.filter(a => a.id !== id)
    saveAssistants(updated)
    setAssistants(updated)

    alert("Asistente eliminado correctamente")
  }

  if (loading) return <p>Cargando...</p>


  return (
    <main className="p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2x1 font-bold"> Asistentes IA</h1>
        <button 
          onClick={() => setOpenModal(true)}
          className="bg-black text-white px-4 py-2 rounded "
        > 
          Crear asistente
        </button>
      </header>

      {assistants.length === 0 ? (
        <p>No hay Asistentes</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assistants.map (a => (
            <div key={a.id} className="border rounded p-4 space-y-2">
              <h2 className="font-semibold">{a.name}</h2>
              <p className="text-sm text-gray-600">{a.language} | {a.tone}</p>
              
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={()=> {
                    setEditing(a)
                    setOpenModal(true)
                  }}
                  className="text-sm underline"
                >
                  Editar
                </button>
                <button className="text-sm underline">Entrenar</button>
                <button 
                  onClick={()=> handleDelete(a.id)}
                  className="text-sm underline text-red-600" 
                >
                  Eliminar
                  </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {assistants.map(a => (
        <div key={a.id}>
            <h2>{a.name}</h2>

          <Link
            href={`/${a.id}`}
            className="text-sm underline"
          >
            Entrenar
          </Link>
        </div>
      ))}
      <AssistantModal 
          open={openModal}
          onClose={() => {
            setOpenModal(false)
            setEditing(null)
          }}
          assistant={editing}
       />
    </main>
  );

  

}
