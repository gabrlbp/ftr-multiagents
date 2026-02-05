import type { BaseMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

export const State = Annotation.Root({
    nextNode: Annotation<string>,
    messages: Annotation<BaseMessage[]>({
        reducer: (curr, next) => curr.concat(next),
        default: () => []
    }),
})