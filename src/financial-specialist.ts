import { AIMessage } from "@langchain/core/messages"
import type { State } from "./state"

export const financialAction = (state: typeof State.State) => {
    console.log('Financial specialist')
    return {
        messages: [new AIMessage('OI da IA')]
    }
}