import { useState } from "react";
import { apiBase } from "./services.js";

const sessionKey = "hirfa.v1.user";

async function signIn(username, password) {
  let response;
  try {
    response = await fetch(apiBase + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username.trim(), password })
    });
  } catch {
    throw new Error("تعذّر الاتصال. تأكّد إن الـAPI شغّال وجرّب مرة ثانية.");
  }

  if (response.status === 401) {
    throw new Error("اسم المستخدم أو كلمة المرور غير صحيحة.");
  }
  if (response.status === 400) {
    throw new Error("اكتب اسم المستخدم وكلمة المرور.");
  }
  if (!response.ok) {
    throw new Error("تعذّر تسجيل الدخول. جرّب مرة ثانية.");
  }

  const result = await response.json().catch(() => null);
  if (result?.authenticated !== true || !result.user?.id) {
    throw new Error("تعذّر تسجيل الدخول. جرّب مرة ثانية.");
  }

  try {
    const { id, name, username } = result.user;
    sessionStorage.setItem(sessionKey, JSON.stringify({ id, name, username }));
  } catch {
    throw new Error("تعذّر حفظ تسجيل الدخول في المتصفح.");
  }
}

export function getSignedInUser() {
  try {
    const user = JSON.parse(sessionStorage.getItem(sessionKey));
    return user?.id ? user : null;
  } catch {
    return null;
  }
}

export function clearSignedInUser() {
  sessionStorage.removeItem(sessionKey);
}

export function useLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState("");
  const [pending, setPending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    if (name === "username") {
      setUsername(value);
    } else {
      setPassword(value);
    }
    setError("");
    setInvalidField("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;

    setError("");
    setInvalidField("");

    if (!username.trim() || !password) {
      const field = username.trim() ? "password" : "username";
      setInvalidField(field);
      setError("اكتب اسم المستخدم وكلمة المرور.");
      event.currentTarget.elements.namedItem(field).focus();
      return;
    }

    setPending(true);
    try {
      await signIn(username, password);
      window.location.replace("index.html");
    } catch (error) {
      setError(error.message);
      setPending(false);
    }
  }

  return { username, password, error, invalidField, pending, handleChange, handleSubmit };
}
