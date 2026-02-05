import { AIMessage } from "@langchain/core/messages"
import type { State } from "./state"

export const commsAction = (state: typeof State.State) => {
    console.log('Comms specialist')
    return {
        messages: [new AIMessage('OI da IA')]
    }
}