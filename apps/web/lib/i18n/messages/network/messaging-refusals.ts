import { defineMessages } from "@/lib/i18n/messages";

// The refusals of the messaging server actions: sending, opening a conversation, blocking and unblocking one.
export const messagingRefusalMessages = defineMessages({
  en: {
    releaseOff: "Messages are not available at the moment.",
    send: {
      closed: "This conversation is closed for new messages.",
      orgSuspended: "No new messages can be sent while an organisation in this conversation is suspended.",
      aal2Required: "Confirm two-step verification again, then send the message.",
      forbidden: "You can no longer send messages in this conversation.",
      rateLimited: "You sent many messages in a short time. Wait a minute, then send this one again.",
      invalid: "Check the message: it is empty, too long or has special characters.",
    },
    open: {
      closed: "A conversation cannot be started here any more.",
      orgSuspended: "No conversation can be started while an organisation is suspended.",
      forbidden: "You cannot start a conversation here.",
    },
    block: {
      alreadyClosed: "This conversation is already closed for new messages.",
      notBlocked: "This conversation is not blocked.",
      onlyBlocker: "Only the person who blocked this conversation can unblock it.",
      rateLimited: "You made many changes today. Try again tomorrow.",
    },
  },
  lt: {
    releaseOff: "Žinutės šiuo metu nepasiekiamos.",
    send: {
      closed: "Šis pokalbis uždarytas naujoms žinutėms.",
      orgSuspended: "Naujų žinučių siųsti negalima, kol viena šio pokalbio organizacija sustabdyta.",
      aal2Required: "Dar kartą patvirtinkite dviejų veiksmų patvirtinimą, tada išsiųskite žinutę.",
      forbidden: "Šiame pokalbyje nebegalite siųsti žinučių.",
      rateLimited: "Per trumpą laiką išsiuntėte daug žinučių. Palaukite minutę ir išsiųskite šią žinutę dar kartą.",
      invalid: "Patikrinkite žinutę: ji tuščia, per ilga arba joje yra specialiųjų simbolių.",
    },
    open: {
      closed: "Čia nebegalima pradėti pokalbio.",
      orgSuspended: "Kol organizacija sustabdyta, pokalbio pradėti negalima.",
      forbidden: "Čia negalite pradėti pokalbio.",
    },
    block: {
      alreadyClosed: "Šis pokalbis jau uždarytas naujoms žinutėms.",
      notBlocked: "Šis pokalbis neužblokuotas.",
      onlyBlocker: "Atblokuoti šį pokalbį gali tik jį užblokavęs asmuo.",
      rateLimited: "Šiandien atlikote daug pakeitimų. Bandykite dar kartą rytoj.",
    },
  },
  ar: {
    releaseOff: "الرسائل غير متاحة حاليًا.",
    send: {
      closed: "هذه المحادثة مغلقة أمام الرسائل الجديدة.",
      orgSuspended: "لا يمكن إرسال رسائل جديدة ما دامت إحدى المؤسسات في هذه المحادثة معلّقة.",
      aal2Required: "أكّد التحقق بخطوتين مرة أخرى، ثم أرسل الرسالة.",
      forbidden: "لم يعد بإمكانك إرسال رسائل في هذه المحادثة.",
      rateLimited: "أرسلت رسائل كثيرة في وقت قصير. انتظر دقيقة، ثم أرسل هذه الرسالة مرة أخرى.",
      invalid: "تحقق من الرسالة: إنها فارغة أو طويلة جدًا أو تحتوي على أحرف خاصة.",
    },
    open: {
      closed: "لم يعد بالإمكان بدء محادثة هنا.",
      orgSuspended: "لا يمكن بدء محادثة ما دامت إحدى المؤسسات معلّقة.",
      forbidden: "لا يمكنك بدء محادثة هنا.",
    },
    block: {
      alreadyClosed: "هذه المحادثة مغلقة بالفعل أمام الرسائل الجديدة.",
      notBlocked: "هذه المحادثة غير محظورة.",
      onlyBlocker: "لا يمكن إلغاء حظر هذه المحادثة إلا لمن حظرها.",
      rateLimited: "أجريت تغييرات كثيرة اليوم. حاول مرة أخرى غدًا.",
    },
  },
  pl: {
    releaseOff: "Wiadomości są w tej chwili niedostępne.",
    send: {
      closed: "Ta rozmowa jest zamknięta dla nowych wiadomości.",
      orgSuspended: "Nie można wysyłać nowych wiadomości, dopóki organizacja w tej rozmowie jest zawieszona.",
      aal2Required: "Ponownie potwierdź weryfikację dwuetapową, a następnie wyślij wiadomość.",
      forbidden: "Nie możesz już wysyłać wiadomości w tej rozmowie.",
      rateLimited: "W krótkim czasie wysłano wiele wiadomości. Odczekaj minutę i wyślij tę wiadomość ponownie.",
      invalid: "Sprawdź wiadomość: jest pusta, za długa lub zawiera znaki specjalne.",
    },
    open: {
      closed: "Nie można już tu rozpocząć rozmowy.",
      orgSuspended: "Nie można rozpocząć rozmowy, dopóki organizacja jest zawieszona.",
      forbidden: "Nie możesz tu rozpocząć rozmowy.",
    },
    block: {
      alreadyClosed: "Ta rozmowa jest już zamknięta dla nowych wiadomości.",
      notBlocked: "Ta rozmowa nie jest zablokowana.",
      onlyBlocker: "Tylko osoba, która zablokowała tę rozmowę, może ją odblokować.",
      rateLimited: "Dziś wprowadzono wiele zmian. Spróbuj ponownie jutro.",
    },
  },
  cs: {
    releaseOff: "Zprávy momentálně nejsou k dispozici.",
    send: {
      closed: "Tato konverzace je uzavřena pro nové zprávy.",
      orgSuspended: "Dokud je organizace v této konverzaci pozastavena, nelze posílat nové zprávy.",
      aal2Required: "Znovu potvrďte dvoufázové ověření a pak zprávu odešlete.",
      forbidden: "V této konverzaci už nemůžete posílat zprávy.",
      rateLimited: "Za krátkou dobu jste poslali mnoho zpráv. Počkejte minutu a pak tuto zprávu pošlete znovu.",
      invalid: "Zkontrolujte zprávu: je prázdná, příliš dlouhá nebo obsahuje speciální znaky.",
    },
    open: {
      closed: "Zde už nelze zahájit konverzaci.",
      orgSuspended: "Dokud je organizace pozastavena, nelze zahájit konverzaci.",
      forbidden: "Zde nemůžete zahájit konverzaci.",
    },
    block: {
      alreadyClosed: "Tato konverzace je už uzavřena pro nové zprávy.",
      notBlocked: "Tato konverzace není zablokována.",
      onlyBlocker: "Odblokovat tuto konverzaci může jen ten, kdo ji zablokoval.",
      rateLimited: "Dnes jste provedli mnoho změn. Zkuste to znovu zítra.",
    },
  },
  de: {
    releaseOff: "Nachrichten sind derzeit nicht verfügbar.",
    send: {
      closed: "Diese Unterhaltung ist für neue Nachrichten geschlossen.",
      orgSuspended: "Solange eine Organisation in dieser Unterhaltung gesperrt ist, können keine neuen Nachrichten gesendet werden.",
      aal2Required: "Bestätigen Sie die Zwei-Schritt-Verifizierung erneut und senden Sie dann die Nachricht.",
      forbidden: "Sie können in dieser Unterhaltung keine Nachrichten mehr senden.",
      rateLimited: "Sie haben in kurzer Zeit viele Nachrichten gesendet. Warten Sie eine Minute und senden Sie diese dann erneut.",
      invalid: "Prüfen Sie die Nachricht: Sie ist leer, zu lang oder enthält Sonderzeichen.",
    },
    open: {
      closed: "Hier kann keine Unterhaltung mehr begonnen werden.",
      orgSuspended: "Solange eine Organisation gesperrt ist, kann keine Unterhaltung begonnen werden.",
      forbidden: "Sie können hier keine Unterhaltung beginnen.",
    },
    block: {
      alreadyClosed: "Diese Unterhaltung ist bereits für neue Nachrichten geschlossen.",
      notBlocked: "Diese Unterhaltung ist nicht blockiert.",
      onlyBlocker: "Nur die Person, die diese Unterhaltung blockiert hat, kann die Blockierung aufheben.",
      rateLimited: "Sie haben heute viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
    },
  },
});
