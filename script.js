const answerText = document.getElementById("answerText");
const askForm = document.getElementById("askForm");
const questionInput = document.getElementById("questionInput");
const micButton = document.getElementById("micButton");
const speakButton = document.getElementById("speakButton");
const demoButton = document.getElementById("demoButton");
const robot = document.getElementById("robot");
const statusPill = document.getElementById("statusPill");
const heartRate = document.getElementById("heartRate");
const modeLabel = document.getElementById("modeLabel");

const responses = [
  {
    keywords: ["اسمك", "من انت", "مين انت", "عرف نفسك", "تعرف نفسك"],
    answer:
      "أنا مساعد العرض الخاص بمشروع CareBot. أشرح فكرة المشروع، طريقة التفاعل، المستشعرات، سيناريو الطوارئ، وعلاقته بتصميم التفاعل HCI.",
  },
  {
    keywords: ["فكرة", "ما هو", "carebot", "كيربوت", "المشروع"],
    answer:
      "CareBot هو روبوت رعاية منزلية ذكي يساعد كبار السن داخل المنزل. يتحدث معهم، يراقب حالتهم الصحية، وينبّه الأهل أو الإسعاف إذا ظهرت حالة خطيرة.",
  },
  {
    keywords: ["hci", "اتش سي اي", "مرتبط", "تفاعل", "إنسان"],
    answer:
      "المشروع مرتبط بالـ HCI لأنه يصمم تفاعلًا طبيعيًا وآمنًا بين الإنسان والروبوت باستخدام الصوت، الحركة، الشاشة، والتنبيهات البصرية، مع مراعاة احتياجات كبار السن.",
  },
  {
    keywords: ["سقوط", "وقع", "طاح", "طارئ", "خطر"],
    answer:
      "إذا اكتشف CareBot سقوطًا، يسأل المريض أولًا: هل أنت بخير؟ إذا لم يرد أو كانت المؤشرات خطيرة، يرسل تنبيهًا فوريًا للأهل ويفتح بثًا مباشرًا، ثم يتصل بالإسعاف عند الحاجة.",
  },
  {
    keywords: ["مستشعر", "حساس", "سكر", "ضغط", "تنفس", "حرارة"],
    answer:
      "CareBot يستخدم مستشعرات لمراقبة السكر، الضغط، التنفس، الحركة، السقوط، درجة الحرارة، الصوت، والوعي أو الاستجابة.",
  },
  {
    keywords: ["هدف", "لماذا", "مشكلة", "أهمية"],
    answer:
      "هدف المشروع هو تقليل مخاطر بقاء كبار السن وحدهم، وتسريع الاستجابة للطوارئ، وإعطاء العائلة شعورًا أكبر بالاطمئنان.",
  },
  {
    keywords: ["كيف", "يتكلم", "يسمع", "يرد"],
    answer:
      "واجهة CareBot تسمع سؤال المستخدم، تحلله، ثم تعرض الرد على الشاشة وتنطقه بصوت واضح، مع تحريك الوجه والذراع أثناء الكلام ليبدو التفاعل طبيعيًا.",
  },
  {
    keywords: ["خصوصية", "امان", "أمان", "بيانات", "كاميرا", "بث"],
    answer:
      "الخصوصية جزء أساسي من التصميم. لا يفتح CareBot البث المباشر إلا عند وجود خطر، وتصل البيانات الصحية فقط للأشخاص المصرح لهم مثل الأهل أو الطبيب.",
  },
  {
    keywords: ["طبيب", "تشخيص", "علاج", "دواء", "أدوية", "ادوية"],
    answer:
      "CareBot لا يستبدل الطبيب ولا يعطي تشخيصًا نهائيًا. دوره هو المراقبة، التذكير، التنبيه المبكر، ومساعدة العائلة على التصرف بسرعة عند ظهور خطر.",
  },
  {
    keywords: ["تكلفة", "سعر", "مكلف", "فلوس", "ميزانية"],
    answer:
      "تكلفة النموذج الأولي منخفضة لأنه يعمل كموقع تفاعلي على آيباد مع صوت وميكروفون. أما النسخة الحقيقية فتحتاج جسم روبوتي ومستشعرات صحية ونظام اتصال بالطوارئ.",
  },
  {
    keywords: ["كبار السن", "كبير السن", "سهولة", "استخدام", "صعب"],
    answer:
      "صممت الواجهة لكبار السن بصوت واضح، أزرار كبيرة، نصوص كبيرة، وردود قصيرة. الهدف أن يكون التفاعل طبيعيًا حتى لمن لا يستخدم التقنية كثيرًا.",
  },
  {
    keywords: ["تطبيق", "اهل", "الأهل", "اشعار", "إشعار", "تنبيه"],
    answer:
      "عند ظهور خطر، يرسل CareBot إشعارًا فوريًا لتطبيق الأهل مع ملخص الحالة. ويمكن فتح بث مباشر في الطوارئ حتى تعرف العائلة ما يحدث بسرعة.",
  },
];

const fallbackAnswers = [
  "سؤال جميل. في نموذج المسابقة أستطيع شرح فكرة CareBot، المستشعرات، طريقة التفاعل، وحالات الطوارئ.",
  "أفهم سؤالك. CareBot صمم ليكون مساعدًا منزليًا آمنًا لكبار السن، وليس مجرد جهاز مراقبة.",
  "يمكن تطوير هذه النقطة بإضافة ذكاء اصطناعي يربط بين الكلام، المؤشرات الحيوية، وسياق حالة المريض داخل المنزل.",
];

let lastAnswer = answerText.textContent;
let conversation = [];
let recognition;
let listening = false;
let aiAvailable = false;
let voices = [];
let voiceEnabled = true;
let preferAiVoice = true;
let activeSpeechId = 0;
let activeQuestionId = 0;
let currentAudio = null;

function normalizeArabic(text) {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findAnswer(question) {
  const normalized = normalizeArabic(question);
  const match = responses.find((item) =>
    item.keywords.some((keyword) => normalized.includes(normalizeArabic(keyword)))
  );

  if (match) {
    return match.answer;
  }

  if (normalized.endsWith("?") || normalized.includes("كيف") || normalized.includes("ليش") || normalized.includes("ما")) {
    return `بالنسبة لسؤالك: "${question.slice(0, 80)}"، يعتمد CareBot على التفاعل الصوتي والشاشة والمستشعرات حتى يفهم حالة كبير السن ويرد بطريقة بسيطة. إذا كانت الحالة عادية يطمئن المستخدم، وإذا ظهرت خطورة ينبه الأهل بسرعة.`;
  }

  const index = Math.abs([...normalized].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % fallbackAnswers.length;
  return fallbackAnswers[index];
}

function setStatus(text) {
  statusPill.innerHTML = `<span class="pulse"></span>${text}`;
}

function setThinking(isThinking) {
  robot.classList.toggle("thinking", isThinking);
  askForm.querySelector("button").disabled = isThinking;
  micButton.disabled = isThinking;
}

function setSpeaking(isSpeaking) {
  robot.classList.toggle("speaking", isSpeaking);
}

function loadVoices() {
  if (!("speechSynthesis" in window)) {
    speakButton.disabled = true;
    return [];
  }

  voices = window.speechSynthesis.getVoices();
  return voices;
}

function pickArabicVoice() {
  const availableVoices = voices.length ? voices : loadVoices();
  const preferredNames = [
    "Microsoft Hamed",
    "Microsoft Zariyah",
    "Hamed",
    "Zariyah",
    "Arabic",
  ];

  return (
    availableVoices.find((voice) => voice.lang?.toLowerCase() === "ar-sa") ||
    availableVoices.find((voice) => voice.lang?.toLowerCase().startsWith("ar")) ||
    availableVoices.find((voice) =>
      preferredNames.some((name) => `${voice.name} ${voice.lang}`.toLowerCase().includes(name.toLowerCase()))
    ) ||
    null
  );
}

function stopAllSpeech() {
  activeSpeechId += 1;
  setSpeaking(false);

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = "";
    currentAudio = null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function splitForSpeech(text) {
  const cleanText = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleanText) {
    return [];
  }

  const sentences = cleanText.match(/[^.!؟?]+[.!؟?]?/g) || [cleanText];
  const chunks = [];
  let current = "";

  sentences.forEach((sentence) => {
    const next = `${current} ${sentence}`.trim();
    if (next.length > 170 && current) {
      chunks.push(current);
      current = sentence.trim();
    } else {
      current = next;
    }
  });

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

async function playAiVoice(text, speechId) {
  const chunks = splitForSpeech(text);
  if (!chunks.length) {
    return false;
  }

  const playChunk = async (chunk) => {
    if (speechId !== activeSpeechId) {
      return false;
    }

    const payload = JSON.stringify({ text: chunk.slice(0, 190) });
    const response = await fetch("/api/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });

    if (!response.ok || !response.headers.get("content-type")?.includes("audio")) {
      return false;
    }

    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    currentAudio = audio;

    await new Promise((resolve, reject) => {
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        if (currentAudio === audio) {
          currentAudio = null;
        }
        resolve();
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        if (currentAudio === audio) {
          currentAudio = null;
        }
        reject(new Error("Audio playback failed"));
      };

      audio.play().catch(reject);
    });

    return speechId === activeSpeechId;
  };

  setSpeaking(true);
  setStatus("يتحدث بصوت Groq");

  for (const chunk of chunks) {
    const played = await playChunk(chunk);
    if (!played) {
      setSpeaking(false);
      return false;
    }
  }

  if (speechId === activeSpeechId) {
    setSpeaking(false);
    setStatus("جاهز للتحدث");
  }
  return true;
}

function speakWithBrowserVoice(text, speechId) {
  if (!("speechSynthesis" in window) || speechId !== activeSpeechId) {
    setStatus("الصوت غير مدعوم");
    return;
  }

  const chunks = splitForSpeech(text);
  if (!chunks.length) {
    return;
  }

  const arabicVoice = pickArabicVoice();
  let index = 0;

  window.speechSynthesis.cancel();
  setSpeaking(true);
  setStatus(arabicVoice ? "يتحدث بصوت المتصفح العربي" : "يتحدث بصوت المتصفح");

  const speakNext = () => {
    if (speechId !== activeSpeechId) {
      setSpeaking(false);
      return;
    }

    if (index >= chunks.length) {
      setSpeaking(false);
      setStatus("جاهز للتحدث");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = arabicVoice?.lang || "ar-SA";
    utterance.voice = arabicVoice;
    utterance.rate = 0.9;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    utterance.onend = () => {
      index += 1;
      speakNext();
    };
    utterance.onerror = () => {
      index += 1;
      speakNext();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNext();
}

function unlockVoice() {
  voiceEnabled = true;
  preferAiVoice = true;
  setStatus("الصوت مفعل");
}

function speak(text) {
  stopAllSpeech();
  const speechId = activeSpeechId;

  playAiVoice(text, speechId)
    .then((played) => {
      if (!played && speechId === activeSpeechId) {
        speakWithBrowserVoice(text, speechId);
      }
    })
    .catch(() => {
      if (speechId === activeSpeechId) {
        speakWithBrowserVoice(text, speechId);
      }
    });
}

async function askAi(question) {
  const payload = JSON.stringify({
    question,
    history: conversation.slice(-8),
  });

  let response;
  let data;

  let fallbackData = null;

  for (const endpoint of ["/api/chat.php", "/api/chat"]) {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });

    data = await response.json().catch(() => null);
    if (response.ok && data?.answer && data.source === "ai") {
      break;
    }

    if (response.ok && data?.answer && !fallbackData) {
      fallbackData = data;
    }
  }

  if (!data?.answer && fallbackData?.answer) {
    data = fallbackData;
  }

  if (!data?.answer) {
    throw new Error(data?.error || "AI request failed");
  }

  aiAvailable = data.source === "ai";
  return data.answer;
}

async function answerQuestion(question) {
  stopAllSpeech();
  const questionId = activeQuestionId + 1;
  activeQuestionId = questionId;
  setThinking(true);
  setStatus("يفكر بالذكاء الاصطناعي");
  answerText.textContent = "لحظة واحدة، أعالج السؤال...";

  let answer;
  try {
    answer = await askAi(question);
    modeLabel.textContent = aiAvailable ? "رد ذكي من Groq" : "رد احتياطي ذكي";
  } catch (error) {
    answer = findAnswer(question);
    aiAvailable = false;
    modeLabel.textContent = "رد احتياطي من المتصفح";
  }

  if (questionId !== activeQuestionId) {
    return;
  }

  lastAnswer = answer;
  answerText.textContent = answer;
  conversation.push({ role: "user", content: question });
  conversation.push({ role: "assistant", content: answer });
  setThinking(false);
  speak(answer);
}

askForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = questionInput.value.trim();
  if (!question) {
    return;
  }
  answerQuestion(question);
  questionInput.value = "";
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    answerQuestion(button.dataset.question);
  });
});


speakButton.addEventListener("click", () => speak(lastAnswer));

demoButton.addEventListener("click", () => {
  const scenario =
    "تنبيه طارئ. تم اكتشاف سقوط وعدم وجود استجابة صوتية من المريض. سأرسل الآن إشعارًا للأهل، وأفتح البث المباشر، وإذا استمرت الحالة سأطلب الإسعاف تلقائيًا.";
  lastAnswer = scenario;
  answerText.textContent = scenario;
  modeLabel.textContent = "سيناريو طوارئ";
  heartRate.textContent = "112";
  speak(scenario);
  setTimeout(() => {
    heartRate.textContent = "74";
  }, 9000);
});

function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micButton.title = "التعرف على الصوت غير مدعوم في هذا المتصفح. استخدم الكتابة بدلًا من ذلك.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "ar-SA";
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    listening = true;
    micButton.classList.add("listening");
    setStatus("أستمع للسؤال");
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    questionInput.value = transcript;
    answerQuestion(transcript);
  };

  recognition.onend = () => {
    listening = false;
    micButton.classList.remove("listening");
    if (!robot.classList.contains("speaking")) {
      setStatus("جاهز للتحدث");
    }
  };

  recognition.onerror = () => {
    listening = false;
    micButton.classList.remove("listening");
    setStatus("اكتب السؤال");
  };
}

micButton.addEventListener("click", () => {
  if (!recognition) {
    answerText.textContent = "الميكروفون غير مدعوم في هذا المتصفح. يمكنك كتابة السؤال في المربع وسأرد صوتيًا.";
    lastAnswer = answerText.textContent;
    speak(lastAnswer);
    return;
  }

  if (listening) {
    recognition.stop();
  } else {
    stopAllSpeech();
    recognition.start();
  }
});

setInterval(() => {
  if (!robot.classList.contains("speaking")) {
    const nextRate = 72 + Math.floor(Math.random() * 5);
    heartRate.textContent = nextRate;
  }
}, 3000);

setupSpeechRecognition();
loadVoices();
unlockVoice();

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}









