import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ContactFormRHF() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
    mode: "onSubmit",
  });

  async function onValid(data) {
    setStatus("loading");
    setError("");

    try {
      // RHF форма отправляет JSON (в методичке именно так)
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = await res.json();
      console.log("RHF JSON response:", json);

      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setError(err?.message || "Network error");
    }
  }

  function onInvalid(formErrors) {
    console.warn("Form errors:", formErrors);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onValid, onInvalid)}>
      <label className="contact-form__label">
        ПІБ
        <input
          className="contact-form__input"
          placeholder="Ваше ПІБ"
          {...register("name", {
            required: "Вкажіть ПІБ",
            minLength: { value: 2, message: "Мінімум 2 символи" },
          })}
        />
      </label>
      {errors.name && <small className="contact-form__err">{errors.name.message}</small>}

      <label className="contact-form__label">
        Email
        <input
          className="contact-form__input"
          placeholder="you@example.com"
          type="email"
          {...register("email", {
            required: "Вкажіть email",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Некоректний email",
            },
          })}
        />
      </label>
      {errors.email && <small className="contact-form__err">{errors.email.message}</small>}

      <label className="contact-form__label">
        Повідомлення
        <textarea
          className="contact-form__textarea"
          placeholder="Ваше повідомлення"
          rows={4}
          {...register("message", {
            required: "Вкажіть повідомлення",
            minLength: { value: 2, message: "Мінімум 2 символи" },
          })}
        />
      </label>
      {errors.message && (
        <small className="contact-form__err">{errors.message.message}</small>
      )}

      <button className="contact-form__btn" disabled={isSubmitting || status === "loading"}>
        {status === "loading" ? "Надсилання..." : "Надіслати (JSON)"}
      </button>

      {status === "success" && <p className="contact-form__ok">Відправлено! Дивись консоль.</p>}
      {status === "error" && <p className="contact-form__err">Помилка: {error}</p>}
    </form>
  );
}
