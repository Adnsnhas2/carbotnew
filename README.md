# CareBot

واجهة تفاعلية عربية لعرض مشروع CareBot في المسابقة.

## التشغيل بدون ذكاء اصطناعي خارجي

```powershell
node server.js
```

ثم افتح:

```text
http://localhost:5174
```

سيعمل الموقع بردود عربية احتياطية مناسبة للعرض.

## التشغيل مع Groq

ضع مفتاح Groq في متغير البيئة ثم شغل الخادم:

```powershell
$env:GROQ_API_KEY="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"
node server.js
```

يمكن تغيير نموذج Groq إذا احتجت:

```powershell
$env:GROQ_MODEL="llama-3.1-8b-instant"
node server.js
```

## التشغيل مع OpenAI

يمكنك أيضًا استخدام OpenAI بدل Groq:

```powershell
$env:OPENAI_API_KEY="ضع_المفتاح_هنا"
node server.js
```

يمكن تغيير النموذج إذا احتجت:

```powershell
$env:OPENAI_MODEL="gpt-4o-mini"
node server.js
```

بعدها يستطيع الحكام سؤال CareBot بحرية، والردود ستولد تلقائيًا بالعربية مع صوت وحركة على الشاشة.

ملاحظة: إذا كان مفتاح Groq و OpenAI موجودين معًا، سيستخدم الموقع Groq تلقائيًا.

## استخدام PHP بدل Node

إذا رفعت الموقع على استضافة تدعم PHP، افتح ملف `config.php` وضع مفتاح Groq مكان `ضع_مفتاح_Groq_هنا`:

```php
<?php
define("GROQ_API_KEY", "ضع_مفتاح_Groq_هنا");
define("GROQ_MODEL", "llama-3.1-8b-instant");
?>
```

ملف `api/chat.php` سيقرأ المفتاح من `config.php` ويتصل بـ Groq عبر cURL.

لتفعيل صوت ذكاء اصطناعي عربي بدل صوت المتصفح، ضع مفتاح OpenAI للصوت في `config.php`:

```php
define("OPENAI_TTS_API_KEY", "ضع_مفتاح_OpenAI_للصوت_هنا");
define("OPENAI_TTS_MODEL", "gpt-4o-mini-tts");
define("OPENAI_TTS_VOICE", "coral");
```

بعدها سيولد الموقع ملف صوت تلقائيًا لكل رد ويشغله داخل الواجهة. إذا لم تضع مفتاح الصوت، سيحاول الرجوع إلى صوت المتصفح العادي.

يدعم الموقع أيضًا صوت Groq العربي باستخدام نفس `GROQ_API_KEY`:

```php
define("GROQ_TTS_MODEL", "canopylabs/orpheus-arabic-saudi");
define("GROQ_TTS_VOICE", "abdullah");
```

قبل استخدامه، افتح نموذج الصوت في Groq واقبل شروط الاستخدام للحساب نفسه:

```text
https://console.groq.com/playground?model=canopylabs%2Forpheus-arabic-saudi
```

للتجربة محليًا بخادم PHP:

```powershell
php -S localhost:5174
```

ثم افتح:

```text
http://localhost:5174
```

