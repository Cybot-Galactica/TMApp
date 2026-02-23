import { useState } from "react";

const API_URL = "https://cybotgalactica.pythonanywhere.com/api/submit/";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    amount: "",
    comment: "",
  });
  const [result, setResult] = useState("");

  const update = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const submit = async () => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResult(data.result);
    setStep(4);
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "0 auto" }}>
      {step === 1 && (
        <div>
          <h2>Шаг 1 — Личные данные</h2>
          <input placeholder="Имя" value={formData.name}
            onChange={e => update("name", e.target.value)}
            style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }} />
          <input placeholder="Телефон" value={formData.phone}
            onChange={e => update("phone", e.target.value)}
            style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }} />
          <button onClick={() => setStep(2)}
            disabled={!formData.name || !formData.phone}>Далее</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Шаг 2 — Сумма</h2>
          <input placeholder="Сумма" type="number" value={formData.amount}
            onChange={e => update("amount", e.target.value)}
            style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }} />
          {formData.amount && (
            <p>Итого с комиссией: {(+formData.amount * 1.1).toFixed(2)} руб.</p>
          )}
          <button onClick={() => setStep(1)}>Назад</button>
          <button onClick={() => setStep(3)}
            disabled={!formData.amount}>Далее</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>Шаг 3 — Комментарий</h2>
          <textarea placeholder="Комментарий" value={formData.comment}
            onChange={e => update("comment", e.target.value)}
            style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }} />
          <button onClick={() => setStep(2)}>Назад</button>
          <button onClick={submit}>Отправить</button>
        </div>
      )}

      {step === 4 && (
        <div>
          <h2>Готово!</h2>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}