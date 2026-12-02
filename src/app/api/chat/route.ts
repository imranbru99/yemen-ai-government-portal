import { streamText, type ModelMessage } from "ai";
import {
  buildSystemPrompt,
  getGovernmentModel,
  mockGovernmentReply,
} from "@/lib/ai";
import { getCountryName } from "@/lib/country";

export const runtime = "nodejs";

type ChatRequestBody = {
  messages?: Array<{ role: string; content: string }>;
  department?: string;
};

function chunkTextStream(text: string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const tokens = text.split(/(\s+)/);

  return new ReadableStream({
    start(controller) {
      let index = 0;
      const tick = () => {
        if (index >= tokens.length) {
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(tokens[index] ?? ""));
        index += 1;
        setTimeout(tick, 16);
      };
      tick();
    },
  });
}

export async function POST(req: Request) {
  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const messages = (body.messages ?? []).filter(
    (m) => m.role === "user" || m.role === "assistant" || m.role === "system"
  ) as ModelMessage[];

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  let userText = "";
  if (lastUser?.content) {
    if (typeof lastUser.content === "string") {
      userText = lastUser.content;
    } else if (Array.isArray(lastUser.content)) {
      userText = lastUser.content
        .map((part) => (part.type === "text" ? part.text : ""))
        .join(" ");
    }
  }

  const department = body.department;
  const model = getGovernmentModel();

  if (!model) {
    const reply = mockGovernmentReply(userText, department);
    return new Response(chunkTextStream(reply), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const result = streamText({
    model,
    system: buildSystemPrompt(department, getCountryName()),
    messages,
  });

  return result.toTextStreamResponse();
}