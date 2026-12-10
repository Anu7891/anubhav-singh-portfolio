import { site } from "./data";

// Form-to-email. If NEXT_PUBLIC_WEB3FORMS_KEY is set, Web3Forms is used;
// otherwise FormSubmit (https://formsubmit.co) delivers to site.email with no key.
// FormSubmit sends a one-time "Activate Form" email on the first submission.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export type OutgoingMessage = {
  subject: string;
  name: string;
  email: string;
  message: string;
  botcheck?: boolean;
};

export async function sendMessage({ subject, name, email, message, botcheck }: OutgoingMessage): Promise<boolean> {
  try {
    const res = WEB3FORMS_KEY
      ? await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: "Portfolio",
            name,
            email,
            message,
            botcheck: botcheck ? "on" : "",
          }),
        })
      : await fetch(`https://formsubmit.co/ajax/${site.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            _honey: botcheck ? "bot" : "",
            name,
            email,
            message,
          }),
        });
    const json = await res.json();
    return json?.success === true || json?.success === "true";
  } catch {
    return false;
  }
}
