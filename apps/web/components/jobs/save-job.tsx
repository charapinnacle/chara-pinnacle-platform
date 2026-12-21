import { Bookmark } from "lucide-react";
import { FormButton } from "@/components/forms/form-button";
import { SaveJobButton } from "@/components/jobs/save-job-button";
import { requireLogin } from "@/lib/actions/vacancy";
import { jobActionMessages } from "@/lib/i18n/messages/public/jobs-actions";
import type { Viewer } from "@/lib/jobs/viewer";

type SaveJobProps = { jobId: string; title: string; viewer: Exclude<Viewer, "company">; saved: boolean; next: string; lang: string };

// A visitor is sent to log in and comes back to the page `next`.
export function SaveJob({ jobId, title, viewer, saved, next, lang }: SaveJobProps) {
  if (viewer === "candidate") return <SaveJobButton jobId={jobId} title={title} saved={saved} />;
  const { saveJob } = jobActionMessages(lang);
  return (
    <form action={requireLogin.bind(null, "save", jobId, next)}>
      <FormButton variant="secondary" className="w-auto" aria-label={`${saveJob}: ${title}`}>
        <Bookmark aria-hidden className="size-4" />
        {saveJob}
      </FormButton>
    </form>
  );
}
