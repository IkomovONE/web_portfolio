import { SubmitButton } from "@/components/SubmitButton";
import {
  EditorSection,
  Entry,
  Field,
  Fields,
  FormActions,
  TextArea,
} from "@/components/admin/FormControls";
import { deleteReference, saveReference } from "@/app/admin/actions";
import { readContent } from "@/lib/db";
import { AdminStatus } from "@/components/admin/AdminStatus";

type AdminPageProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export const instant = false;

export default async function AdminReferencesPage({ searchParams }: AdminPageProps) {
  const content = readContent();

  return (
    <>
      <AdminStatus searchParams={searchParams} />

      <EditorSection title="References">
        {content.recommendations.map((reference, index) => (
          <Entry key={`${reference.name}-${index}`} title={reference.name}>
            <form action={saveReference}>
              <input type="hidden" name="index" value={index} />
              <Fields>
                <Field label="Name" name="name" defaultValue={reference.name} required />
                <Field label="Role" name="role" defaultValue={reference.role} required />
              </Fields>
              <div className="mt-5">
                <TextArea
                  label="Recommendation"
                  name="text"
                  defaultValue={reference.text}
                  rows={7}
                  required
                />
              </div>
              <FormActions>
                <SubmitButton>Save reference</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteReference} className="mt-3">
              <input type="hidden" name="index" value={index} />
              <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this reference?">
                Delete reference
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add reference" open={content.recommendations.length === 0}>
          <form action={saveReference}>
            <input type="hidden" name="index" value="" />
            <Fields>
              <Field label="Name" name="name" required />
              <Field label="Role" name="role" required />
            </Fields>
            <div className="mt-5">
              <TextArea label="Recommendation" name="text" rows={7} required />
            </div>
            <FormActions>
              <SubmitButton>Add reference</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>
    </>
  );
}
