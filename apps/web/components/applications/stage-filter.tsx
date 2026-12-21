import { FormButton } from "@/components/forms/form-button";
import { NativeSelect } from "@/components/forms/native-select";
import { applicationStageOptionsIn } from "@/lib/applications/presentation";
import { pathLocale } from "@/lib/i18n/locale";
import { applicationStageMessages } from "@/lib/i18n/messages/worker/application-stages";

// basePath is the address of the list with everything but the stage and the page (it may carry a query). A list of
// submitted candidates passes its own stages (Submitted in place of Applied).
type StageFilterProps = {
  basePath: string;
  stage: string | null;
  options?: readonly { value: string; label: string }[];
};

// The address is the state of the list: the form is a plain GET, so it works without JavaScript, and nothing changes
// until the reader presses Apply (WCAG 3.2.2). It shows the first page of the chosen stage, in the language of the list.
export function StageFilter({ basePath, stage, options }: StageFilterProps) {
  const lang = pathLocale(basePath);
  const t = applicationStageMessages(lang).filter;
  const [path, query = ""] = basePath.split("?");

  return (
    <form action={path} method="get" className="flex flex-wrap items-end gap-3">
      {[...new URLSearchParams(query)].map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <div className="grid gap-2 sm:w-64">
        <label htmlFor="stage-filter" className="text-small leading-snug font-medium">
          {t.label}
        </label>
        <NativeSelect id="stage-filter" name="stage" defaultValue={stage ?? ""}>
          <option value="">{t.all}</option>
          {(options ?? applicationStageOptionsIn(lang)).map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </NativeSelect>
      </div>
      <FormButton type="submit" variant="secondary" className="w-auto">
        {t.apply}
      </FormButton>
    </form>
  );
}
