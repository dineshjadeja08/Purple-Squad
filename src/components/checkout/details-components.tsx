"use client";

import { X } from "lucide-react";
import { useMemo, useState } from "react";
import { useCheckoutStore } from "@/stores/checkout.store";

const issues = ["Not cooling", "Water leakage", "Unusual noise", "Bad smell", "Not turning on", "Gas issue", "Other"];
const allowed = ["image/jpeg", "image/png", "image/webp", "video/mp4"];

export function IssueSelector() {
  const selected = useCheckoutStore((state) => state.issueTypes);
  const setIssues = useCheckoutStore((state) => state.setIssues);
  return (
    <div className="flex flex-wrap gap-2">
      {issues.map((issue) => {
        const active = selected.includes(issue);
        return <button key={issue} type="button" onClick={() => setIssues(active ? selected.filter((item) => item !== issue) : [...selected, issue])} className={`rounded-xl border px-3 py-2 text-sm font-semibold ${active ? "border-violet-700 bg-violet-50 text-violet-800" : "border-neutral-200 bg-white text-neutral-600"}`}>{issue}</button>;
      })}
    </div>
  );
}

export function ProblemDetailsForm() {
  const notes = useCheckoutStore((state) => state.notes);
  const setNotes = useCheckoutStore((state) => state.setNotes);
  const attachments = useCheckoutStore((state) => state.attachmentsMetadata);
  const setAttachments = useCheckoutStore((state) => state.setAttachments);
  const [files, setFiles] = useState<Array<{ file: File; url: string }>>([]);
  const previews = useMemo(() => files, [files]);

  return (
    <div className="space-y-6">
      <IssueSelector />
      <label className="block text-sm font-semibold text-neutral-800">
        Describe the problem
        <textarea value={notes} onChange={(event) => setNotes(event.target.value.slice(0, 400))} rows={5} placeholder="Example: The AC is running but the room is not cooling properly." className="mt-2 w-full rounded-2xl border border-neutral-200 p-3 font-normal outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" />
        <span className="mt-1 block text-xs font-normal text-neutral-500">{notes.length}/400</span>
      </label>
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-5">
        <label className="cursor-pointer font-semibold text-violet-700">
          Add photos or videos
          <input type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4" className="sr-only" onChange={(event) => {
            const next = Array.from(event.target.files ?? []).filter((file) => allowed.includes(file.type)).slice(0, 4).map((file) => ({ file, url: URL.createObjectURL(file) }));
            setFiles(next);
            setAttachments(next.map(({ file }) => ({ name: file.name, type: file.type, size: file.size })));
          }} />
        </label>
        <p className="mt-1 text-sm text-neutral-500">JPG, PNG, WebP or MP4. Preview only, no upload yet.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {previews.map(({ file, url }) => (
            <div key={url} className="flex items-center justify-between rounded-xl border border-neutral-200 p-3">
              <a href={url} target="_blank" className="truncate text-sm font-medium text-neutral-700">{file.name}</a>
              <button type="button" onClick={() => { const next = files.filter((item) => item.url !== url); setFiles(next); setAttachments(attachments.filter((item) => item.name !== file.name)); URL.revokeObjectURL(url); }} aria-label={`Remove ${file.name}`}><X className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
