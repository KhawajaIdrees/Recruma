import OpenAI from "openai";
import { NextResponse } from "next/server";

interface ResumeGenerationResponse {
  choices: Array<{ message: { content: string } }>;
}

const apiKey = process.env.OPENROUTER_API_KEY;

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: apiKey,
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "X-Title": process.env.NEXT_PUBLIC_SITE_NAME || "Recruma",
  },
});

/** Free model fallbacks verified against OpenRouter's current model catalog. */
const FREE_MODELS = [
  { id: "baidu/ernie-5.5-flash-preview:free", supportsJsonMode: true },
  { id: "recursive/flint-v1.0:free", supportsJsonMode: true },
  { id: "nvidia/nemotron-3.5-lightning:free", supportsJsonMode: false },
  { id: "liquid/lfm-3-1.7b:free", supportsJsonMode: true },
  { id: "nvidia/nemotron-3-ultra-550b-a55b:free", supportsJsonMode: false },
];

/** Safe messages returned to the browser — never include model IDs, keys, or provider payloads. */
const CLIENT_ERRORS = {
  missingKey: "Resume generation is temporarily unavailable. Please try again later.",
  invalidRequest: "We could not process that request. Please check your input and try again.",
  allFailed: "AI providers are temporarily unavailable or busy. Please try again in a minute.",
  unexpected: "Something went wrong. Please try again.",
} as const;

function cleanJsonString(str: string) {
  let cleaned = str.trim();
  const markdownMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (markdownMatch && markdownMatch[1]) {
    cleaned = markdownMatch[1].trim();
  }
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace >= firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }
  return cleaned;
}

/** Short opaque id for correlating client reports with server logs. */
function requestId() {
  return `gen_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function clientError(message: string, status: number, id: string) {
  return NextResponse.json(
    { success: false, error: message, code: id },
    { status }
  );
}

export async function POST(req: Request) {
  const id = requestId();

  try {
    if (!apiKey) {
      console.error(`[${id}] Missing OPENROUTER_API_KEY`);
      return clientError(CLIENT_ERRORS.missingKey, 503, id);
    }

    let prompt: unknown;
    try {
      const body = await req.json();
      prompt = body?.prompt;
    } catch {
      console.warn(`[${id}] Invalid JSON body`);
      return clientError(CLIENT_ERRORS.invalidRequest, 400, id);
    }

    if (typeof prompt !== "string" || !prompt.trim()) {
      console.warn(`[${id}] Empty or invalid prompt`);
      return clientError(CLIENT_ERRORS.invalidRequest, 400, id);
    }

    const systemPrompt = `You are an expert resume writer. Return a valid JSON object only. No markdown or conversation. Use only facts supported by the user's prompt; leave unknown values as empty strings, use empty arrays for sections with no details, and do not invent details.
    Return this exact structure:
    {
      "personalInfo": { "fullName": "", "email": "", "phone": "", "address": "", "linkedin": "", "github": "", "website": "" },
      "summary": "",
      "experiences": [ { "company": "", "position": "", "startDate": "", "endDate": "", "description": "", "current": false } ],
      "educations": [ { "school": "", "degree": "", "field": "", "startDate": "", "endDate": "", "gpa": "" } ],
      "projects": [ { "name": "", "link": "", "startDate": "", "endDate": "", "description": "", "technologies": "" } ],
      "skills": [ "Skill1", "Skill2" ],
      "languages": [ { "name": "", "proficiency": "" } ],
      "references": [ { "name": "", "relationship": "", "company": "", "email": "", "phone": "" } ]
    }`;

    const errorLog: string[] = [];
    const MODEL_TIMEOUT = process.env.GEN_TIMEOUT_MS
      ? parseInt(process.env.GEN_TIMEOUT_MS, 10)
      : 15000;

    for (let i = 0; i < FREE_MODELS.length; i++) {
      const model = FREE_MODELS[i];
      const modelName = model.id;
      const label = `provider-${i + 1}`;

      try {
        console.log(`[${id}] Attempting ${label} (${modelName})`);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          try {
            controller.abort();
          } catch {
            /* ignore */
          }
        }, MODEL_TIMEOUT);

        let response: ResumeGenerationResponse;
        try {
          response = (await openai.chat.completions.create(
            {
              model: modelName,
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: prompt },
              ],
              ...(model.supportsJsonMode
                ? { response_format: { type: "json_object" as const } }
                : {}),
              max_tokens: 2400,
              temperature: 0.3,
            },
            { signal: controller.signal },
          )) as ResumeGenerationResponse;
        } finally {
          clearTimeout(timeoutId);
        }

        const content = response.choices[0]?.message?.content || "{}";
        const cleanedContent = cleanJsonString(content);

        try {
          const data = JSON.parse(cleanedContent);
          console.log(`[${id}] Success with ${label} (${modelName})`);
          return NextResponse.json({ success: true, data });
        } catch {
          console.warn(`[${id}] ${label} (${modelName}) returned invalid JSON`);
          errorLog.push(`${label}: invalid_json`);
          continue;
        }
      } catch (modelError: unknown) {
        const isAbort =
          modelError &&
          typeof modelError === "object" &&
          "name" in modelError &&
          (modelError as { name?: string }).name === "AbortError";

        if (isAbort) {
          console.warn(`[${id}] ${label} timed out after ${MODEL_TIMEOUT}ms`);
          errorLog.push(`${label}: timeout`);
        } else {
          const errorMessage =
            modelError instanceof Error ? modelError.message : "unknown";
          // Server-only: full provider message stays in the IDE/server terminal
          console.warn(`[${id}] ${label} failed: ${errorMessage}`);
          errorLog.push(`${label}: failed`);
        }
        continue;
      }
    }

    console.error(`[${id}] All providers failed:`, errorLog.join(", "));
    return clientError(CLIENT_ERRORS.allFailed, 503, id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error(`[${id}] Unexpected error:`, message);
    return clientError(CLIENT_ERRORS.unexpected, 500, id);
  }
}
