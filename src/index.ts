import { HumanMessage } from '@langchain/core/messages'
import { StateGraph, START } from '@langchain/langgraph'
import { State } from './state'
import { supervisorAction } from './supervisor'
import { financialAction } from './financial-specialist'
import { schedulingAction } from './scheduling-specialist'
import { commsAction } from './comms-specialist'

const graph = new StateGraph(State)
    .addNode('supervisor', supervisorAction)
    .addNode('financial_specialist', financialAction)
    .addNode('scheduling_specialist', schedulingAction)
    .addNode('comms_specialist', commsAction)
    .addEdge(START, 'supervisor')
    .addConditionalEdges('supervisor', (state: typeof State.State) => {
        return state.nextNode
    })
    .addEdge('financial_specialist', 'supervisor')
    .addEdge('scheduling_specialist', 'supervisor')
    .addEdge('comms_specialist', 'supervisor')
    .compile()

const result = await graph.invoke({ messages: [new HumanMessage('ola, quando sera meu proximo evento em minha agenda?')] })

console.log(result)

const drawableGraph = await graph.getGraphAsync()
const graphImage = await drawableGraph.drawMermaidPng()
const graphArrayBuffer = await graphImage.arrayBuffer()

Bun.write('./graph.png', new Uint8Array(graphArrayBuffer))