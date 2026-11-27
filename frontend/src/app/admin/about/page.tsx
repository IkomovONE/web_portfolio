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
  deleteEducation,
  deleteExperience,
  deleteFocus,
  deleteLanguage,
  saveAbout,
  saveEducation,
  saveExperience,
  saveFocus,
  saveLanguage,
  saveSkills,
} from "@/app/admin/actions";
import { readContent } from "@/lib/db";
import { AdminStatus } from "@/components/admin/AdminStatus";

type AdminPageProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export const instant = false;

export default async function AdminAboutPage({ searchParams }: AdminPageProps) {
  const content = readContent();

  return (
    <>
      <AdminStatus searchParams={searchParams} />

      <EditorSection title="Introduction">
        <form action={saveAbout}>
          <TextArea
            label="Description"
            name="description"
            defaultValue={content.about.description}
            rows={8}
            required
          />
          <FormActions>
            <SubmitButton>Save introduction</SubmitButton>
          </FormActions>
        </form>
      </EditorSection>

      <EditorSection title="Focus areas">
        {content.about.focus.map((item, index) => (
          <Entry key={`${item.title}-${index}`} title={item.title}>
            <form action={saveFocus}>
              <input type="hidden" name="index" value={index} />
              <Field label="Title" name="title" defaultValue={item.title} required />
              <div className="mt-5">
                <TextArea label="Detail" name="detail" defaultValue={item.detail} rows={4} required />
              </div>
              <FormActions>
                <SubmitButton>Save focus area</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteFocus} className="mt-3">
              <input type="hidden" name="index" value={index} />
              <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this focus area?">
                Delete focus area
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add focus area" open={content.about.focus.length === 0}>
          <form action={saveFocus}>
            <input type="hidden" name="index" value="" />
            <Field label="Title" name="title" required />
            <div className="mt-5">
              <TextArea label="Detail" name="detail" rows={4} required />
            </div>
            <FormActions>
              <SubmitButton>Add focus area</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>

      <EditorSection title="Experience" description="Use a new line for each description point.">
        {content.experience.map((item) => (
          <Entry key={item.id} title={`${item.role}, ${item.company}`}>
            <form action={saveExperience}>
              <input type="hidden" name="id" value={item.id} />
              <Fields>
                <Field label="Role" name="role" defaultValue={item.role} required />
                <Field label="Company" name="company" defaultValue={item.company} required />
                <Field label="Period" name="period" defaultValue={item.period} required />
                <Field label="Location" name="location" defaultValue={item.location} required />
              </Fields>
              <div className="mt-5">
                <TextArea
                  label="Description"
                  name="description"
                  defaultValue={item.description.join("\n")}
                  rows={6}
                  help="Write one description point per line."
                  required
                />
              </div>
              <FormActions>
                <SubmitButton>Save experience</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteExperience} className="mt-3">
              <input type="hidden" name="id" value={item.id} />
              <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this experience entry?">
                Delete experience
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add experience" open={content.experience.length === 0}>
          <form action={saveExperience}>
            <input type="hidden" name="id" value="" />
            <Fields>
              <Field label="Role" name="role" required />
              <Field label="Company" name="company" required />
              <Field label="Period" name="period" required />
              <Field label="Location" name="location" required />
            </Fields>
            <div className="mt-5">
              <TextArea
                label="Description"
                name="description"
                rows={6}
                help="Write one description point per line."
                required
              />
            </div>
            <FormActions>
              <SubmitButton>Add experience</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>

      <EditorSection title="Education">
        {content.about.education.map((item, index) => (
          <Entry key={`${item.degree}-${index}`} title={item.degree}>
            <form action={saveEducation}>
              <input type="hidden" name="index" value={index} />
              <Fields>
                <Field label="Degree" name="degree" defaultValue={item.degree} required />
                <Field label="School" name="school" defaultValue={item.school} required />
                <Field label="Year" name="year" defaultValue={item.year} required />
              </Fields>
              <FormActions>
                <SubmitButton>Save education</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteEducation} className="mt-3">
              <input type="hidden" name="index" value={index} />
              <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this education entry?">
                Delete education
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add education" open={content.about.education.length === 0}>
          <form action={saveEducation}>
            <input type="hidden" name="index" value="" />
            <Fields>
              <Field label="Degree" name="degree" required />
              <Field label="School" name="school" required />
              <Field label="Year" name="year" required />
            </Fields>
            <FormActions>
              <SubmitButton>Add education</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>

      <EditorSection title="Skills" description="Separate every skill with a comma.">
        <form action={saveSkills}>
          <Fields>
            <TextArea
              label="Frontend"
              name="frontend"
              defaultValue={content.skills.frontend.join(", ")}
              rows={3}
            />
            <TextArea
              label="Backend"
              name="backend"
              defaultValue={content.skills.backend.join(", ")}
              rows={3}
            />
            <TextArea
              label="DevOps"
              name="devops"
              defaultValue={content.skills.devops.join(", ")}
              rows={3}
            />
            <TextArea
              label="Tools"
              name="tools"
              defaultValue={content.skills.tools.join(", ")}
              rows={3}
            />
            <TextArea
              label="Exploring"
              name="exploring"
              defaultValue={content.exploring.join(", ")}
              rows={3}
            />
          </Fields>
          <FormActions>
            <SubmitButton>Save skills</SubmitButton>
          </FormActions>
        </form>
      </EditorSection>

      <EditorSection title="Languages">
        {content.languages.map((item, index) => (
          <Entry key={`${item.name}-${index}`} title={item.name}>
            <form action={saveLanguage}>
              <input type="hidden" name="index" value={index} />
              <Fields>
                <Field label="Language" name="name" defaultValue={item.name} required />
                <Field label="Level" name="level" defaultValue={item.level} required />
              </Fields>
              <FormActions>
                <SubmitButton>Save language</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteLanguage} className="mt-3">
              <input type="hidden" name="index" value={index} />
              <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this language?">
                Delete language
              </SubmitButton>
            </form>
          </Entry>
        ))}
        <Entry title="Add language" open={content.languages.length === 0}>
          <form action={saveLanguage}>
            <input type="hidden" name="index" value="" />
            <Fields>
              <Field label="Language" name="name" required />
              <Field label="Level" name="level" required />
            </Fields>
            <FormActions>
              <SubmitButton>Add language</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>
    </>
  );
}
