import { AIMessage } from "@langchain/core/messages"
import type { State } from "./state"

export const schedulingAction = (state: typeof State.State) => {
    console.log('Scheduling specialist')
    return {
        messages: [new AIMessage('Dia 12/10/2026')]
    }
}