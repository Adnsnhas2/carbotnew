const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 5174);
const providers = {
  groq: {
    name: "Groq",
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
    url: "https://api.groq.com/openai/v1/chat/completions",
  },
  openai: {
    name: "OpenAI",
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    url: "https://api.openai.com/v1/chat/completions",
  },
};
const activeProvider = providers.groq.apiKey ? providers.groq : providers.openai.apiKey ? providers.openai : null;
const ttsProvider = {
  groqApiKey: process.env.GROQ_API_KEY,
  groqModel: process.env.GROQ_TTS_MODEL || "canopylabs/orpheus-arabic-saudi",
  groqVoice: process.env.GROQ_TTS_VOICE || "abdullah",
};
const root = __dirname;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const projectContext = `
أنت CareBot، روبوت رعاية منزلية ذكي مصمم لمساعدة كبار السن داخل المنزل.
تتكلم بالعربية الواضحة، بأسلوب لطيف وقصير ومناسب للمسابقة.
اشرح المشروع كأنك الروبوت نفسه على شاشة آيباد.

معلومات ثابتة عن المشروع:
- CareBot روبوت بحجم طفلة عمرها 3 سنوات.
- لديه شاشة كبيرة في الصدر وشخصية كرتونية تفاعلية.
- يراقب السكر، الضغط، التنفس، الحركة، السقوط، الحرارة، الصوت، الوعي والاستجابة.
- يتحدث مع المريض، ينبهه، يساعده، ويطمئن العائلة.
- عند السقوط أو الخطر: يسأل المريض، يرسل إشعارًا للأهل، يفتح بثًا مباشرًا، ويتصل بالإسعاف إذا كانت الحالة حرجة.
- علاقته بالـ HCI: Human-Robot Interaction, Context-Aware Interaction, Multimodal Interaction, Safety-Critical Design, User-Centered Design, Accessibility.

قواعد مهمة:
- لا تقدم تشخيصًا طبيًا نهائيًا.
- قل إن CareBot يساعد ويراقب وينبه، لكنه لا يغني عن الطبيب.
- اجعل الرد من 2 إلى 4 جمل غالبًا.
- إذا سأل الحكم بالإنجليزية، أجب بالعربية مع إمكانية ذكر المصطلح الإنجليزي.
`;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on("data", (chunk) => {
      chunks.push(chunk);
      size += chunk.length;
      if (size > 1_000_000) {
        req.destroy();
        reject(new Error("Request body is too large"));
      }
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function fallbackAnswer(question) {
  const normalized = String(question || "").toLowerCase();

  if (/(اسمك|من انت|مين انت|تعرف نفسك|عرف نفسك)/.test(normalized)) {
    return "أنا مساعد العرض الخاص بمشروع CareBot. أقدر أشرح الفكرة، آلية التفاعل، المستشعرات، سيناريو الطوارئ، ولماذا المشروع مناسب لمجال HCI.";
  }

  if (/(تكلف|سعر|مكلف|فلوس|ميزاني)/.test(normalized)) {
    return "التكلفة تعتمد على نوع النسخة. في النموذج الأولي نستخدم آيباد أو موقع تفاعلي مع ميكروفون وصوت، أما النسخة الحقيقية فتحتاج مستشعرات صحية وجسم روبوتي ونظام اتصال بالطوارئ.";
  }

  if (/(خصوصية|امان|أمان|بيانات|بث|كاميرا)/.test(normalized)) {
    return "الخصوصية جزء أساسي من التصميم. لا يتم فتح البث المباشر إلا في حالة خطر، ويتم إرسال البيانات الصحية للأهل أو الطبيب المصرح لهم فقط مع تنبيهات واضحة للمستخدم.";
  }

  if (/(طبيب|تشخيص|علاج|دواء|ادوية|أدوية)/.test(normalized)) {
    return "CareBot لا يستبدل الطبيب ولا يعطي تشخيصًا نهائيًا. دوره هو المراقبة، التذكير، التنبيه المبكر، ومساعدة العائلة على التصرف بسرعة عند ظهور خطر.";
  }

  if (/(كبار السن|كبير السن|المستخدم|صعب|سهولة|استخدام)/.test(normalized)) {
    return "صممت الواجهة لتناسب كبار السن: صوت واضح، أزرار كبيرة، نصوص كبيرة، ردود قصيرة، وتنبيهات بصرية وصوتية. الهدف أن يكون التفاعل طبيعيًا وبسيطًا حتى لمن لا يستخدم التقنية كثيرًا.";
  }

  if (/(سقوط|وقع|طاح|طارئ|خطر)/.test(normalized)) {
    return "إذا اكتشفت سقوطًا، أسأل المريض أولًا: هل أنت بخير؟ إذا لم أجد استجابة أو ظهرت مؤشرات خطيرة، أرسل تنبيهًا للأهل وأفتح بثًا مباشرًا ثم أطلب الإسعاف عند الحاجة.";
  }

  if (/(hci|تفاعل|انسان|إنسان|واجهة)/.test(normalized)) {
    return "أنا مرتبط بالـ HCI لأنني أصمم تفاعلًا طبيعيًا وآمنًا بين الإنسان والروبوت. أستخدم الصوت، الشاشة، الحركة، والتنبيهات حتى يكون التواصل واضحًا ومناسبًا لكبار السن.";
  }

  if (/(مستشعر|حساس|سكر|ضغط|تنفس|حرارة)/.test(normalized)) {
    return "أراقب مؤشرات مهمة مثل السكر، الضغط، التنفس، الحركة، السقوط، الحرارة، الصوت، والوعي. هذه البيانات تساعدني على اكتشاف الخطر مبكرًا وتنبيه العائلة بسرعة.";
  }

  return `بالنسبة لسؤالك: "${String(question).slice(0, 80)}"، الفكرة في CareBot هي تحويل الرعاية المنزلية إلى تفاعل ذكي وسهل. أستخدم الصوت والشاشة والمستشعرات حتى أفهم حالة كبير السن، أطمئنه، وأنبه العائلة عند الحاجة.`;
}

async function handleChat(req, res) {
  const rawBody = await readBody(req);
  const body = JSON.parse(rawBody || "{}");
  const question = String(body.question || "").trim();
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!question) {
    sendJson(res, 400, { error: "Question is required" });
    return;
  }

  if (!activeProvider) {
    sendJson(res, 200, { answer: fallbackAnswer(question), source: "fallback" });
    return;
  }

  const messages = [
    { role: "system", content: projectContext },
    ...history
      .filter((item) => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
      .map((item) => ({ role: item.role, content: item.content.slice(0, 1200) })),
    { role: "user", content: question },
  ];

  const aiResponse = await fetch(activeProvider.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${activeProvider.apiKey}`,
    },
    body: JSON.stringify({
      model: activeProvider.model,
      messages,
      temperature: 0.55,
      max_tokens: 260,
    }),
  });

  const data = await aiResponse.json();
  if (!aiResponse.ok) {
    sendJson(res, 200, { answer: fallbackAnswer(question), source: "fallback", error: data.error?.message });
    return;
  }

  const answer = data.choices?.[0]?.message?.content?.trim();
  sendJson(res, 200, {
    answer: answer || fallbackAnswer(question),
    source: answer ? "ai" : "fallback",
    provider: answer ? activeProvider.name : "Fallback",
  });
}

async function handleTts(req, res) {
  const rawBody = await readBody(req);
  const body = JSON.parse(rawBody || "{}");
  const text = String(body.text || "").normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 190);

  if (!text) {
    sendJson(res, 400, { error: "Text is required" });
    return;
  }

  if (!ttsProvider.groqApiKey) {
    sendJson(res, 404, { error: "GROQ_API_KEY is missing" });
    return;
  }

  const ttsResponse = await fetch("https://api.groq.com/openai/v1/audio/speech", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ttsProvider.groqApiKey}`,
    },
    body: Buffer.from(
      JSON.stringify({
        model: ttsProvider.groqModel,
        voice: ttsProvider.groqVoice,
        input: text,
        response_format: "wav",
      }),
      "utf8"
    ),
  });

  if (!ttsResponse.ok) {
    const errorText = await ttsResponse.text().catch(() => "");
    sendJson(res, 502, {
      error: "Groq voice request failed",
      status: ttsResponse.status,
      details: errorText,
    });
    return;
  }

  const audioBuffer = Buffer.from(await ttsResponse.arrayBuffer());
  res.writeHead(200, {
    "Content-Type": "audio/wav",
    "Cache-Control": "no-store",
  });
  res.end(audioBuffer);
}

function serveStatic(req, res) {
  const requestPath = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
  const safePath = requestPath === "/" ? "/index.html" : requestPath;
  const filePath = path.normalize(path.join(root, safePath));

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    res.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/chat") {
      await handleChat(req, res);
      return;
    }

    if (req.method === "POST" && req.url === "/api/tts") {
      await handleTts(req, res);
      return;
    }

    if (req.method === "GET") {
      serveStatic(req, res);
      return;
    }

    res.writeHead(405);
    res.end("Method not allowed");
  } catch (error) {
    sendJson(res, 500, { error: "Server error", details: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`CareBot is running on http://localhost:${PORT}`);
  console.log(
    activeProvider
      ? `AI mode enabled with ${activeProvider.name}: ${activeProvider.model}`
      : "AI key missing. Fallback Arabic demo mode is active."
  );
});




