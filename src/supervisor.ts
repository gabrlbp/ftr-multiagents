import { z } from 'zod'
import { ai } from './google-genai'
import type { State } from './state'
import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts'

const routingTool = {
    name: 'routingTool',
    description: 'Selecione o proximo estado',
    schema: z.object({
        next: z.enum(['financial_specialist', 'scheduling_specialist', 'comms_specialist', 'END'])
    })
}

const prompt = ChatPromptTemplate.fromMessages([
    ['system', 'Você éo supervisor de um consultorio. Tome a melhor ação para atender as demandas com base na conversa a seguir: '],
    new MessagesPlaceholder('messages'),
    ['human', 'Escolha um desses proximos estados: financial_specialist, scheduling_specialist, comms_specialist, END (Utilize essa opção para terminar o chamado). Retorne apenas o estado escolhido.']
])

export const supervisorAction = async (state: typeof State.State) => {
    const aiWithTool = ai.bindTools([routingTool], {
        tool_choice: 'routingTool'
    })

    const aiResponse = await prompt.pipe(aiWithTool).invoke({
        messages: state.messages
    })
    console.log('Escolhendo especialista')

    if (aiResponse.tool_calls) {
        console.log(`Supervisor chamou ${aiResponse.tool_calls[0]?.args.next}`)

        return {
            nextNode: aiResponse.tool_calls[0]?.args.next
        }
    }

    console.log('Supervisor terminou o chat')
    return {
        nextNode: 'END'
    }
}