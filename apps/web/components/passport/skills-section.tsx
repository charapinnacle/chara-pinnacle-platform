"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { ListRow } from "@/components/passport/list-row";
import { addSkill, removeSkill } from "@/lib/actions/passport";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { useLang } from "@/lib/i18n/use-lang";
import { skillSuggestions } from "@/lib/passport/skill-suggestions";
import { skillFormSchema, validateSkill } from "@/lib/validation/passport";

type Skill = { id: string; name: string };

export function SkillsSection({ skills, max }: { skills: Skill[]; max: number }) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).skills;
  const names = skills.map(({ name }) => name);
  const { form, onSubmit } = usePassportForm(
    skillFormSchema(lang),
    { skill: "" },
    async (values) => {
      const checked = validateSkill(names, values.skill, max, lang);
      if (checked.status === "refused") return { errors: { skill: checked.message } };
      if (checked.status === "duplicate") return { errors: { skill: passportValidationMessages(lang).skillDuplicate } };
      return addSkill(values);
    },
    { failureTitle: t.failed, saved: t.added, resetOnSuccess: true },
  );
  const taken = new Set(names.map((name) => name.toLowerCase()));
  const options = skillSuggestions
    .filter((suggestion) => !taken.has(suggestion.toLowerCase()))
    .map((suggestion) => ({ value: suggestion, label: suggestion }));

  return (
    <div className="grid gap-5">
      {skills.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2">
          {skills.map((skill) => (
            <ListRow key={skill.id} name={skill.name} removed={t.removed} remove={() => removeSkill(skill.id)}>
              {skill.name}
            </ListRow>
          ))}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <ComboboxField
          freeText
          control={form.control}
          name="skill"
          label={t.label}
          description={t.hint}
          placeholder={t.placeholder}
          options={options}
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}
