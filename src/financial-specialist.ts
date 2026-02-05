import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import type { State } from "./state"
import { createAgent, DynamicStructuredTool } from "langchain"
import { ai } from "./google-genai"

const payBill = new DynamicStructuredTool({
    name: 'pay_bill',
    description: 'Função para pagar conta',
    schema: {},
    func: async () => {
        console.log(`${payBill.name} chamada`)

        return 'Sua conta foi paga com sucesso!'
    }
})

const getPaidBills = new DynamicStructuredTool({
    name: 'get_paid_bills',
    description: 'Função para buscar contas pagas',
    schema: {},
    func: async () => {
        console.log(`${getPaidBills.name} chamada`)

        return 'Lista de contas pagas recuperada com sucesso!'
    }
})

const createBill = new DynamicStructuredTool({
    name: 'create_bill',
    description: 'Função para criar conta a pagar',
    schema: {},
    func: async () => {
        console.log(`${createBill.name} chamada`)

        return 'Conta a pagar criada com sucesso!'
    }
})

const agent = createAgent({
    model: ai,
    tools: [payBill, getPaidBills, createBill],
    systemPrompt: new SystemMessage("Você é um analista financeiro de um consultório analise a conversa e tome a melhor ação para atender o usuario")
})

export const financialAction = async (state: typeof State.State) => {
    const result = await agent.invoke(state)
    const response = result.messages[result.messages.length - 1]

    return {
        messages: [new HumanMessage({
            name: 'financial_specialist',
            content: response?.content
        })]
    }
}