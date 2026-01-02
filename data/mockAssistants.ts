import { Assistant } from "@/types/assistant";

export const mockAssistants: Assistant[] = [
    {
        id : "1",
        name : "Asistente de ventas",
        language : "Español",
        tone : "Profesional",
        responselength : { short: 30, medium: 50, long: 20 },
        audioEnabled : true,
        rules : "Eres un asistente especializado en ventas."
    },
    {
        id : "2",
        name : "Soporte Técnico",
        language : "Inglés",
        tone : "Amigable",
        responselength : { short: 30, medium: 50, long: 20 },
        audioEnabled : true,
        rules : "Ayudas a resolver problemas técnicos."
    }
]