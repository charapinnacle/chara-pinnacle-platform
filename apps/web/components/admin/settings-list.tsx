import { Settings2 } from "lucide-react";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { SettingDialog } from "@/components/admin/setting-dialog";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Section } from "@/components/layout/section";
import { listEditableSettings } from "@/lib/dal/plan-editor";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { settingMessages } from "@/lib/i18n/messages/admin/settings";
import { isReleaseSwitch, releaseWarning, ruleText, settingValueText, type SettingRule } from "@/lib/validation/plan-editor";

function SettingsTable({ caption, rules, release, lang }: { caption: string; rules: readonly SettingRule[]; release?: boolean; lang: Locale }) {
  const t = settingMessages(lang);
  const columns = release
    ? [t.releaseColumns.release, t.releaseColumns.state, t.releaseColumns.documents, t.releaseColumns.actions]
    : [t.settingColumns.setting, t.settingColumns.value, t.settingColumns.rule, t.settingColumns.actions];
  return (
    <ResultsTable caption={caption} columns={columns}>
      {rules.map((rule) => {
        const gaps = releaseWarning(rule, "true", lang);
        return (
          <tr key={rule.key}>
            <td className={`${cell} break-words`}>
              <span className="block font-medium">{rule.label}</span>
              <span dir="ltr" className="block text-small text-muted-foreground wrap-break-word">
                {rule.key}
              </span>
            </td>
            <td className={`${cell} wrap-break-word`}>
              {release ? (
                <StatusBadge status={rule.value === "true" ? "success" : "neutral"}>{rule.value === "true" ? t.live : t.off}</StatusBadge>
              ) : (
                settingValueText(rule, rule.value, lang)
              )}
            </td>
            <td className={`${cell} break-words`}>
              {release
                ? rule.releaseFeature === null
                  ? t.noneNeeded
                  : gaps.length > 0
                    ? t.notApproved(gaps.length, gaps.join("; "))
                    : t.allApproved
                : ruleText(rule, lang)}
            </td>
            <td className={cell}>
              <SettingDialog rule={rule} />
            </td>
          </tr>
        );
      })}
    </ResultsTable>
  );
}

// The settings an administrator may change (FR-R2 AC7, NFR-O5); everything else is changed by a reviewed migration.
export async function SettingsList({ lang: page }: { lang: string }) {
  const lang = asLocale(page);
  const t = settingMessages(lang);
  const rules = await listEditableSettings(lang);
  if (rules.length === 0) return <EmptyState icon={Settings2} title={t.empty} />;
  const releases = rules.filter(isReleaseSwitch);
  const others = rules.filter((rule) => !isReleaseSwitch(rule));

  return (
    <div className="grid gap-page">
      {releases.length > 0 ? (
        <Section id="releases" title={t.releases} description={t.releasesDescription}>
          <SettingsTable caption={t.releaseSwitches} rules={releases} release lang={lang} />
        </Section>
      ) : null}
      <Section id="settings" title={t.settings}>
        <SettingsTable caption={t.platformSettings} rules={others} lang={lang} />
      </Section>
    </div>
  );
}
