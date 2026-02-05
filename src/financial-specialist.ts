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

const financialSpecialistAgent = createAgent({
    model: ai,
    tools: [payBill],
    systemPrompt: new SystemMessage("Você é um analista financeiro de um consultório analise a conversa e tome a melhor ação para atender o usuario")
})

export const financialAction = async (state: typeof State.State) => {
    console.log('Financial specialist')

    const result = await financialSpecialistAgent.invoke(state)
    const financialSpecialistResponse = result.messages[result.messages.length - 1]

    return {
        messages: [new HumanMessage({
            name: 'financial_specialist',
            content: financialSpecialistResponse?.content
        })]
    }
}