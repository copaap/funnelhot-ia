export interface ResponseLength{
    short : number
    medium : number
    long : number
}
export interface Assistant {
    id : string
    name : string
    language : string
    tone : string
    responselength : ResponseLength
    audioEnabled : boolean
    rules? : string
}