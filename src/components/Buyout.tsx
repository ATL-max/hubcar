import { useState } from "react";
import { Banknote, Camera, Check, Copy, Edit3, MessageCircle, Phone, Send, Sofa, Truck } from "lucide-react";
import { BUYOUT_MAX_URL, BUYOUT_PHONE_DISPLAY, BUYOUT_PHONE_RAW, buyoutTelegramLink } from "../data/site";
import { copyToClipboard } from "../utils/clipboard";

const CONDITIONS = ["На ходу", "После ДТП", "Не заводится"];

const STEPS = [
  { icon: Camera, title: "Покажи её нам", text: "Перед, зад, салон. Куда слать фото, скажем по телефону" },
  { icon: Banknote, title: "Назовём цену за 10 минут", text: "Да, мы быстрые. Здесь это плюс" },
  { icon: Truck, title: "Увезём сами", text: "Свой эвакуатор, договор и деньги сразу" },
];

export default function Buyout() {
  const [car, setCar] = useState("");
  const [condition, setCondition] = useState(CONDITIONS[0]);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ car?: string; phone?: string; consent?: string }>({});
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const digits = phone.replace(/\D/g, "");
  const message = [
    "Здравствуйте! Хочу продать авто на разбор.",
    `Автомобиль: ${car.trim()}`,
    `Состояние: ${condition}`,
    `Телефон: ${phone.trim()}`,
  ].join("\n");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (car.trim().length < 3) nextErrors.car = "Как её зовут? Например: Kia Rio";
    if (digits.length < 10) nextErrors.phone = "Номер нужен целиком, 10–11 цифр. Не стесняйся";
    if (!consent) nextErrors.consent = "Подтверди согласие на обработку персональных данных";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ok = await copyToClipboard(message);
    setCopied(ok);
    setDone(true);
  };

  return (
    <section id="buyout" className="scroll-mt-24 veil py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          {/* Левая половина: оффер выкупа */}
          <div>
            <div className="inline-flex items-center gap-2 bg-deep border border-accent/50 text-accent text-xs font-black px-3 py-1.5 rounded-lg uppercase tracking-wider">
              <Sofa className="w-4 h-4" /> Выкуп авто • Кожаный диван
            </div>
            <h2 className="font-display text-cream text-3xl sm:text-4xl leading-[1.12] mt-4">
              Твоя уже не заводится? Веди на кастинг.
            </h2>
            <p className="text-fog text-sm sm:text-base font-medium leading-relaxed mt-4 max-w-lg">
              Берём машины после ДТП, с мёртвым мотором и совсем не на ходу. Приедем на своём
              эвакуаторе, заплатим сразу, по договору. Раздевать будем уже без тебя.
            </p>

            <div className="mt-6 space-y-3">
              {STEPS.map((s, i) => (
                <div key={s.title} className="flex items-center gap-4 bg-panel border border-line2 rounded-xl p-3.5">
                  <span className="relative shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-deep border border-line2 text-accent">
                    <s.icon className="w-5 h-5" />
                    <span className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-accent text-deep text-[11px] font-black flex items-center justify-center border border-deep">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-cream font-extrabold text-sm">{s.title}</h3>
                    <p className="text-fog text-xs font-medium mt-0.5">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-hand text-accent text-[22px] font-bold mt-5 rotate-[-1deg]">
              Много жрёт, громко стонет, по утрам не заводится? Наш типаж.
            </p>
          </div>

          {/* Правая половина: форма */}
          <div className="manga-panel bg-cream text-deep border-2 border-deep rounded-2xl p-5 sm:p-7">
            {!done ? (
              <form onSubmit={submit} noValidate>
                <h3 className="font-display text-deep text-xl sm:text-2xl leading-snug">
                  Анкета на кастинг
                </h3>
                <p className="text-deep/70 text-xs sm:text-sm font-semibold mt-1.5">
                  Три вопроса про машину. Раздеваться пока не надо.
                </p>

                <label className="block mt-5">
                  <span className="text-xs font-black uppercase tracking-wider text-deep/80">
                    Марка, модель и год
                  </span>
                  <input
                    type="text"
                    value={car}
                    onChange={(e) => {
                      setCar(e.target.value);
                      if (errors.car) setErrors((prev) => ({ ...prev, car: undefined }));
                    }}
                    placeholder="Например: Volkswagen Polo 2013"
                    className={`mt-2 w-full bg-white border-2 rounded-xl px-4 py-3.5 text-base font-bold text-deep placeholder:text-deep/40 focus:outline-none transition ${
                      errors.car ? "border-red-500" : "border-deep/20 focus:border-deep"
                    }`}
                  />
                  {errors.car && <span className="block text-xs font-bold text-red-600 mt-1.5">{errors.car}</span>}
                </label>

                <div className="mt-4">
                  <span className="text-xs font-black uppercase tracking-wider text-deep/80">
                    В каком она состоянии?
                  </span>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCondition(c)}
                        aria-pressed={condition === c}
                        className={`py-2.5 rounded-xl text-xs sm:text-sm font-black border-2 transition cursor-pointer ${
                          condition === c
                            ? "bg-deep text-accent border-deep"
                            : "bg-white text-deep border-deep/20 hover:border-deep/50"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block mt-4">
                  <span className="text-xs font-black uppercase tracking-wider text-deep/80">
                    Твой телефон
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+7 (999) 123-45-67"
                    inputMode="tel"
                    className={`mt-2 w-full bg-white border-2 rounded-xl px-4 py-3.5 text-base font-bold text-deep placeholder:text-deep/40 focus:outline-none transition ${
                      errors.phone ? "border-red-500" : "border-deep/20 focus:border-deep"
                    }`}
                  />
                  {errors.phone && <span className="block text-xs font-bold text-red-600 mt-1.5">{errors.phone}</span>}
                </label>

                <label className={`mt-4 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[11px] leading-snug font-semibold cursor-pointer transition ${errors.consent ? "border-red-400 bg-red-500/10 text-red-700" : "border-deep/20 bg-white text-deep/80"}`}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked) setErrors((prev) => ({ ...prev, consent: undefined }));
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff9400]"
                  />
                  <span>
                    Согласен с{" "}
                    <a href="#privacy" className="font-bold underline decoration-dotted" onClick={(e) => e.stopPropagation()}>
                      обработкой персональных данных
                    </a>
                    {errors.consent && <span className="block text-red-600 font-bold mt-1">{errors.consent}</span>}
                  </span>
                </label>

                <button
                  type="submit"
                  className="manga-btn mt-5 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep cursor-pointer"
                >
                  Сколько за неё дадите?
                </button>
                <p className="text-center text-xs font-bold text-deep/60 mt-3">
                  Соберём сообщение, отправишь его одной кнопкой
                </p>
              </form>
            ) : (
              <div className="animate-pop-in">
                <div className="w-12 h-12 rounded-full bg-accent text-deep flex items-center justify-center mb-4">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>
                <h3 className="font-display text-deep text-xl sm:text-2xl leading-snug">
                  Анкета готова. Слабо отправить?
                </h3>
                <p className="text-deep/75 text-sm font-semibold mt-2">
                  Отправь её в Telegram или MAX — цену назовём минут за десять. В MAX вставь скопированный текст в чат. А можешь просто позвонить.
                  {copied && " Текст заявки уже скопирован."}
                </p>

                <div className="bg-white border-2 border-deep/15 rounded-xl p-4 my-4 font-mono text-xs leading-relaxed text-deep whitespace-pre-line">
                  {message}
                </div>

                <a
                  href={buyoutTelegramLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="manga-btn w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep mb-3"
                >
                  <Send className="w-4 h-4" />
                  Отправить в Telegram
                </a>
                <a
                  href={BUYOUT_MAX_URL}
                  onClick={() => void copyToClipboard(message).then(setCopied)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-deep text-cream font-bold text-base mb-3"
                >
                  <MessageCircle className="w-4 h-4 text-accent" />
                  Отправить в MAX
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={async () => setCopied(await copyToClipboard(message))}
                    className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-white border-2 border-deep/20 text-deep font-bold text-xs cursor-pointer hover:border-deep/50 transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Скопировать текст
                  </button>
                  <a
                    href={`tel:${BUYOUT_PHONE_RAW}`}
                    className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-deep text-cream font-bold text-xs text-center leading-tight"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                    {BUYOUT_PHONE_DISPLAY}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-deep/70 hover:text-deep cursor-pointer mx-auto"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Изменить данные заявки
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
