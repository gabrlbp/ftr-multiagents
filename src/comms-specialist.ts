import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import type { State } from "./state"
import { createAgent, DynamicStructuredTool } from "langchain"
import { ai } from "./google-genai"

const sendMessage = new DynamicStructuredTool({
    name: 'send_message',
    description: 'Função para enviar mensagem',
    schema: {},
    func: async () => {
        console.log(`${sendMessage.name} chamada`)

        return 'Mensagem enviada com sucesso!'
    }
})

const getMessages = new DynamicStructuredTool({
    name: 'get_messages',
    description: 'Função para buscar mensagens',
    schema: {},
    func: async () => {
        console.log(`${getMessages.name} chamada`)

        return 'Lista de mensagens recuperada com sucesso!'
    }
})

const createNotification = new DynamicStructuredTool({
    name: 'create_notification',
    description: 'Função para criar notificação',
    schema: {},
    func: async () => {
        console.log(`${createNotification.name} chamada`)

        return 'Notificação criada com sucesso!'
    }
})

const agent = createAgent({
    model: ai,
    tools: [sendMessage, getMessages, createNotification],
    systemPrompt: new SystemMessage("Você é um especialista em comunicação de um consultório, analise a conversa e tome a melhor ação para atender o usuário")
})

export const commsAction = async (state: typeof State.State) => {
    const result = await agent.invoke(state)
    const response = result.messages[result.messages.length - 1]

    return {
        messages: [new HumanMessage({
            name: 'comms_specialist',
            content: response?.content
        })]
    }
}
