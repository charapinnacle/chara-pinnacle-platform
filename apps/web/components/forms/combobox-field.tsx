"use client";

import type { FieldPath, FieldValues } from "react-hook-form";
import { Combobox } from "@/components/forms/combobox";
import { FormField } from "@/components/forms/form-field";
import type { ComboboxOption } from "@/lib/combobox";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { useLang } from "@/lib/i18n/use-lang";

type ComboboxFieldProps<T extends FieldValues, N extends FieldPath<T>> = Omit<
  React.ComponentProps<typeof FormField<T, N>>,
  "children"
> & {
  placeholder: string;
  options: readonly ComboboxOption[];
  emptyText?: string;
  freeText?: boolean;
  noScriptSelect?: boolean;
} & Pick<React.ComponentProps<typeof Combobox>, "inputName" | "maxLength" | "prefiltered" | "onQueryChange">;

export function ComboboxField<T extends FieldValues, N extends FieldPath<T>>({
  placeholder,
  options,
  emptyText,
  freeText = false,
  noScriptSelect = false,
  inputName,
  maxLength,
  prefiltered,
  onQueryChange,
  ...fieldProps
}: ComboboxFieldProps<T, N>) {
  const t = formsMessages(useLang());
  return (
    <FormField {...fieldProps}>
      {({ ref, value, ...controlProps }) => (
        <Combobox
          {...controlProps}
          label={fieldProps.label}
          placeholder={placeholder}
          inputRef={ref}
          value={String(value ?? "")}
          options={options}
          emptyText={emptyText ?? t.noMatch}
          freeText={freeText}
          noScriptSelect={noScriptSelect}
          inputName={inputName}
          maxLength={maxLength}
          prefiltered={prefiltered}
          onQueryChange={onQueryChange}
        />
      )}
    </FormField>
  );
}
