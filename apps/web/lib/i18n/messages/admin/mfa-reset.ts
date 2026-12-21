import { defineMessages } from "@/lib/i18n/messages";

// The MFA reset page of the console: the form, its outcome and the refusals of the reset.
export const mfaResetMessages = defineMessages({
  en: {
    title: "MFA reset",
    sectionTitle: "Reset two-step verification",
    sectionDescription:
      "Only after you have checked the identity of the person. Their authenticator is removed, they are signed out on every device and told by email, and they set it up again at the next sign-in.",
    failure: "Two-step verification was not reset",
    done: "The reset is queued. The person is signed out and told by email.",
    userId: "User id",
    identityChecked: "I have verified this person's identity",
    submit: "Reset two-step verification",
    ownAccount: "You cannot reset your own two-step verification.",
    noUser: "No account has this user id",
  },
  lt: {
    title: "MFA atkūrimas",
    sectionTitle: "Iš naujo nustatyti dviejų veiksmų patvirtinimą",
    sectionDescription:
      "Tik patikrinę asmens tapatybę. Asmens autentifikavimo programa pašalinama, jis atjungiamas visuose įrenginiuose ir informuojamas el. paštu, o kitą kartą prisijungdamas patvirtinimą nustato iš naujo.",
    failure: "Dviejų veiksmų patvirtinimas nebuvo nustatytas iš naujo",
    done: "Nustatymas iš naujo įtrauktas į eilę. Asmuo atjungiamas ir informuojamas el. paštu.",
    userId: "Naudotojo ID",
    identityChecked: "Patikrinau šio asmens tapatybę",
    submit: "Iš naujo nustatyti dviejų veiksmų patvirtinimą",
    ownAccount: "Negalite iš naujo nustatyti savo dviejų veiksmų patvirtinimo.",
    noUser: "Paskyros su šiuo naudotojo ID nėra",
  },
  ar: {
    title: "إعادة ضبط المصادقة متعددة العوامل",
    sectionTitle: "إعادة تعيين التحقق بخطوتين",
    sectionDescription:
      "فقط بعد أن تتحقق من هوية الشخص. يُزال تطبيق المصادقة لديه، ويُسجَّل خروجه من جميع الأجهزة ويُبلَّغ بالبريد الإلكتروني، ثم يُعدّه من جديد عند تسجيل الدخول التالي.",
    failure: "لم تتم إعادة تعيين التحقق بخطوتين",
    done: "تمت جدولة إعادة التعيين. يُسجَّل خروج الشخص ويُبلَّغ بالبريد الإلكتروني.",
    userId: "معرّف المستخدم",
    identityChecked: "تحققت من هوية هذا الشخص",
    submit: "إعادة تعيين التحقق بخطوتين",
    ownAccount: "لا يمكنك إعادة تعيين التحقق بخطوتين الخاص بك.",
    noUser: "لا يوجد حساب بمعرّف المستخدم هذا",
  },
  pl: {
    title: "Reset MFA",
    sectionTitle: "Zresetuj weryfikację dwuetapową",
    sectionDescription:
      "Tylko po sprawdzeniu tożsamości osoby. Jej aplikacja uwierzytelniająca zostanie usunięta, osoba zostanie wylogowana na wszystkich urządzeniach i powiadomiona e-mailem, a przy następnym logowaniu skonfiguruje weryfikację ponownie.",
    failure: "Weryfikacja dwuetapowa nie została zresetowana",
    done: "Reset został zaplanowany. Osoba zostanie wylogowana i powiadomiona e-mailem.",
    userId: "Identyfikator użytkownika",
    identityChecked: "Tożsamość tej osoby została przeze mnie zweryfikowana",
    submit: "Zresetuj weryfikację dwuetapową",
    ownAccount: "Nie możesz zresetować własnej weryfikacji dwuetapowej.",
    noUser: "Żadne konto nie ma tego identyfikatora użytkownika",
  },
  cs: {
    title: "Obnovení MFA",
    sectionTitle: "Obnovit dvoufázové ověření",
    sectionDescription:
      "Pouze poté, co ověříte totožnost osoby. Její ověřovací aplikace bude odebrána, osoba bude odhlášena na všech zařízeních a informována e-mailem a při dalším přihlášení si ověření nastaví znovu.",
    failure: "Dvoufázové ověření nebylo obnoveno",
    done: "Obnovení je zařazeno do fronty. Osoba bude odhlášena a informována e-mailem.",
    userId: "ID uživatele",
    identityChecked: "Totožnost této osoby byla ověřena",
    submit: "Obnovit dvoufázové ověření",
    ownAccount: "Nemůžete obnovit vlastní dvoufázové ověření.",
    noUser: "Žádný účet nemá toto ID uživatele",
  },
  de: {
    title: "MFA zurücksetzen",
    sectionTitle: "Bestätigung in zwei Schritten zurücksetzen",
    sectionDescription:
      "Erst nachdem Sie die Identität der Person geprüft haben. Ihr Authenticator wird entfernt, sie wird auf allen Geräten abgemeldet und per E-Mail informiert und richtet die Bestätigung bei der nächsten Anmeldung neu ein.",
    failure: "Die Bestätigung in zwei Schritten wurde nicht zurückgesetzt",
    done: "Das Zurücksetzen ist eingeplant. Die Person wird abgemeldet und per E-Mail informiert.",
    userId: "Nutzer-ID",
    identityChecked: "Ich habe die Identität dieser Person geprüft",
    submit: "Bestätigung in zwei Schritten zurücksetzen",
    ownAccount: "Sie können Ihre eigene Bestätigung in zwei Schritten nicht zurücksetzen.",
    noUser: "Kein Konto hat diese Nutzer-ID",
  },
});
