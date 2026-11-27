import Image from "next/image";
import { SubmitButton } from "@/components/SubmitButton";
import {
  EditorSection,
  Entry,
  Field,
  Fields,
  FormActions,
  TextArea,
} from "@/components/admin/FormControls";
import {
  deleteNowItem,
  saveNowItem,
  saveProfile,
  uploadAvatar,
} from "@/app/admin/actions";
import { readContent } from "@/lib/db";
import { AdminStatus } from "@/components/admin/AdminStatus";

type AdminPageProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export const instant = false;

export default async function AdminHomePage({ searchParams }: AdminPageProps) {
  const content = readContent();
  const { personalInfo } = content;

  return (
    <>
      <AdminStatus searchParams={searchParams} />

      <EditorSection title="Profile and contact" description="Update the details shown across the portfolio and contact page.">
        <form action={saveProfile}>
          <Fields>
            <Field label="Name" name="name" defaultValue={personalInfo.name} required />
            <Field label="Title" name="title" defaultValue={personalInfo.title} required />
            <Field label="Email" name="email" type="email" defaultValue={personalInfo.email} required />
            <Field label="Phone" name="phone" defaultValue={personalInfo.phone} />
            <Field label="GitHub" name="github" type="url" defaultValue={personalInfo.github} />
            <Field label="LinkedIn" name="linkedin" type="url" defaultValue={personalInfo.linkedin} />
            <Field label="Location" name="location" defaultValue={personalInfo.location} required />
          </Fields>
          <div className="mt-5">
            <TextArea label="Tagline" name="tagline" defaultValue={personalInfo.tagline} rows={3} required />
          </div>
          <FormActions>
            <SubmitButton>Save profile</SubmitButton>
          </FormActions>
        </form>
      </EditorSection>

      <EditorSection title="Profile picture">
        <form action={uploadAvatar} className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <Image
            src={personalInfo.avatar}
            alt={`${personalInfo.name} profile picture`}
            width={personalInfo.avatarWidth}
            height={personalInfo.avatarHeight}
            className="h-36 w-36 shrink-0 rounded-md object-cover"
          />
          <div className="min-w-0 flex-1">
            <label className="block space-y-2 text-sm font-medium">
              <span>Upload picture</span>
              <input
                type="file"
                name="image"
                accept="image/jpeg,image/png,image/webp"
                required
                className="block w-full rounded-md border border-hairline bg-background px-3 py-2 text-xs file:mr-3 file:rounded file:border-0 file:bg-tint file:px-3 file:py-1.5 file:text-xs"
              />
            </label>
            <p className="mt-3 text-xs text-subtle">JPEG, PNG or WebP, up to 8 MB.</p>
            <FormActions>
              <SubmitButton pendingLabel="Uploading…">Upload avatar</SubmitButton>
            </FormActions>
          </div>
        </form>
      </EditorSection>

      <EditorSection title="Now" description="Keep the short list of current activities up to date.">
        {content.nowItems.map((item, index) => (
          <Entry key={`${item.label}-${index}`} title={item.label}>
            <form action={saveNowItem}>
              <input type="hidden" name="index" value={index} />
              <Fields>
                <Field label="Label" name="label" defaultValue={item.label} required />
              </Fields>
              <div className="mt-5">
                <TextArea label="Text" name="text" defaultValue={item.text} rows={4} required />
              </div>
              <FormActions>
                <SubmitButton>Save now item</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteNowItem} className="mt-3">
              <input type="hidden" name="index" value={index} />
              <SubmitButton
                variant="danger"
                pendingLabel="Deleting…"
                confirm="Delete this now item?"
              >
                Delete now item
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add now item" open={content.nowItems.length === 0}>
          <form action={saveNowItem}>
            <input type="hidden" name="index" value="" />
            <Fields>
              <Field label="Label" name="label" required />
            </Fields>
            <div className="mt-5">
              <TextArea label="Text" name="text" rows={4} required />
            </div>
            <FormActions>
              <SubmitButton>Add now item</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>
    </>
  );
}
