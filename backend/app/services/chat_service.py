from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

from app.prompts.system_prompt import SYSTEM_PROMPT
from app.schemas import ChatRequest
from app.services.llm_factory import create_llm


def build_messages(request: ChatRequest) -> list:
    messages = [SystemMessage(content=SYSTEM_PROMPT)]

    for item in request.history:
        if item.role == "user":
            messages.append(HumanMessage(content=item.content))
        else:
            messages.append(AIMessage(content=item.content))

    messages.append(HumanMessage(content=request.message))
    return messages


async def generate_chat_response(request: ChatRequest) -> str:
    llm = create_llm(request.model)
    response = await llm.ainvoke(build_messages(request))
    content = response.content

    if isinstance(content, str):
        return content

    text_parts = []
    if isinstance(content, list):
        for block in content:
            if isinstance(block, str):
                text_parts.append(block)
            elif isinstance(block, dict) and isinstance(block.get("text"), str):
                text_parts.append(block["text"])

    return "".join(text_parts).strip()


async def stream_chat_response(request: ChatRequest):
    llm = create_llm(request.model, streaming=True)

    async for chunk in llm.astream(build_messages(request)):
        content = chunk.content

        if isinstance(content, str):
            if content:
                yield content
            continue

        if isinstance(content, list):
            for block in content:
                if isinstance(block, str) and block:
                    yield block
                elif isinstance(block, dict) and isinstance(block.get("text"), str):
                    yield block["text"]