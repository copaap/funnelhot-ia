import { Assistant } from "@/types/assistant";
import { mockAssistants } from "@/data/mockAssistants";

const KEY = "assistants"

export function getAssistants(): Assistant[] {
    if (typeof window === "undefined") return[]

    const data = localStorage.getItem(KEY)

    if(!data){
        localStorage.setItem(KEY, JSON.stringify(mockAssistants))
        return mockAssistants
    }
   
    try {
        const parsed = JSON.parse(data)
    
        if (!Array.isArray(parsed)) {
          throw new Error("Invalid data shape")
        }
    
        return parsed as Assistant[]
      } catch (error) {
        console.error("Invalid assistants in storage, resetting", error)
        localStorage.setItem(KEY, JSON.stringify(mockAssistants))
        return mockAssistants
      }

}

export function saveAssistants(assistants: Assistant[]){
    if (typeof window === "undefined") return
    localStorage.setItem(KEY, JSON.stringify(assistants))
}