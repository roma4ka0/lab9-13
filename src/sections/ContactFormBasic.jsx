import { useState } from "react";

export default function ContactFormBasic() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();

    setStatus("loading");
    setError("");

    const form = e.target;
    const fd = new FormData(form);

    try {
      // IMPORTANT:
      // Мы отправляем на локальный /echo/post (через proxy Vite), чтобы не ловить CORS в dev
      const res = await fetch("/echo/post", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      console.log("FormData response:", json);

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err?.message || "Network error");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label className="contact-form__label">
        ПІБ
        <input
          className="contact-form__input"
          name="name"
          placeholder="Ваше ПІБ"
          required
          minLength={2}
        />
      </label>

      <label className="contact-form__label">
        Email
        <input
          className="contact-form__input"
          type="email"
          name="email"
          placeholder="you@example.com"
          required
        />
      </label>

      <label className="contact-form__label">
        Повідомлення
        <textarea
          className="contact-form__textarea"
          name="message"
          placeholder="Ваше повідомлення"
          required
          minLength={2}
          rows={4}
        />
      </label>

      <button className="contact-form__btn" disabled={status === "loading"}>
        {status === "loading" ? "Надсилання..." : "Надіслати (FormData)"}
      </button>

      {status === "success" && (
        <p className="contact-form__ok">Відправлено! Перевір відповідь у консолі.</p>
      )}

      {status === "error" && (
        <p className="contact-form__err">Помилка: {error}</p>
      )}
    </form>
  );
}
