import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import type { State } from "./state"
import { createAgent, DynamicStructuredTool } from "langchain"
import { ai } from "./google-genai"

const getAppointments = new DynamicStructuredTool({
    name: 'get_appointments',
    description: 'Função para buscar agendamentos',
    schema: {},
    func: async () => {
        console.log(`${getAppointments.name} chamada`)

        return 'Lista de agendamentos recuperada com sucesso!'
    }
})

const createAppointment = new DynamicStructuredTool({
    name: 'create_appointment',
    description: 'Função para criar agendamento',
    schema: {},
    func: async () => {
        console.log(`${createAppointment.name} chamada`)

        return 'Agendamento criado com sucesso!'
    }
})

const cancelAppointment = new DynamicStructuredTool({
    name: 'cancel_appointment',
    description: 'Função para cancelar agendamento',
    schema: {},
    func: async () => {
        console.log(`${cancelAppointment.name} chamada`)

        return 'Agendamento cancelado com sucesso!'
    }
})

const agent = createAgent({
    model: ai,
    tools: [getAppointments, createAppointment, cancelAppointment],
    systemPrompt: new SystemMessage("Você é um especialista em agendamento de um consultório, analise a conversa e tome a melhor ação para atender o usuário")
})

export const schedulingAction = async (state: typeof State.State) => {
    const result = await agent.invoke(state)
    const response = result.messages[result.messages.length - 1]

    return {
        messages: [new HumanMessage({
            name: 'scheduling_specialist',
            content: response?.content
        })]
    }
}
