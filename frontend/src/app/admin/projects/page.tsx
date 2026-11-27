import { SubmitButton } from "@/components/SubmitButton";
import {
  EditorSection,
  Entry,
  Field,
  Fields,
  FormActions,
  TextArea,
} from "@/components/admin/FormControls";
import { ImageEditor } from "@/components/admin/ImageEditor";
import {
  deleteProject,
  deleteProjectImage,
  saveProject,
  saveProjectImage,
  uploadProjectImage,
} from "@/app/admin/actions";
import { readContent } from "@/lib/db";
import { AdminStatus } from "@/components/admin/AdminStatus";

type AdminPageProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export const instant = false;

export default async function AdminProjectsPage({ searchParams }: AdminPageProps) {
  const content = readContent();

  return (
    <>
      <AdminStatus searchParams={searchParams} />

      <EditorSection title="Projects" description="Separate project tags with commas. Save a new project before adding pictures.">
        {content.projects.map((project) => (
          <Entry key={project.id} title={`${project.id}. ${project.title}`}>
            <form action={saveProject}>
              <input type="hidden" name="id" value={project.id} />
              <Fields>
                <Field label="Title" name="title" defaultValue={project.title} required />
                <Field label="Tags" name="tags" defaultValue={project.tags.join(", ")} />
                <Field label="GitHub" name="github" type="url" defaultValue={project.github} />
                <Field label="Demo" name="demo" type="url" defaultValue={project.demo} />
              </Fields>
              <div className="mt-5">
                <TextArea
                  label="Description"
                  name="description"
                  defaultValue={project.description}
                  rows={6}
                  required
                />
              </div>
              <FormActions>
                <SubmitButton>Save project</SubmitButton>
              </FormActions>
            </form>
            <form action={deleteProject} className="mt-3">
              <input type="hidden" name="id" value={project.id} />
              <SubmitButton
                variant="danger"
                pendingLabel="Deleting…"
                confirm="Delete this project and all of its pictures?"
              >
                Delete project
              </SubmitButton>
            </form>
            <ImageEditor
              images={project.images}
              identifierName="id"
              identifier={project.id}
              uploadAction={uploadProjectImage}
              saveAction={saveProjectImage}
              deleteAction={deleteProjectImage}
            />
          </Entry>
        ))}
        <Entry title="Add project" open={content.projects.length === 0}>
          <form action={saveProject}>
            <input type="hidden" name="id" value="" />
            <Fields>
              <Field label="Title" name="title" required />
              <Field label="Tags" name="tags" />
              <Field label="GitHub" name="github" type="url" />
              <Field label="Demo" name="demo" type="url" />
            </Fields>
            <div className="mt-5">
              <TextArea label="Description" name="description" rows={6} required />
            </div>
            <FormActions>
              <SubmitButton>Add project</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>
    </>
  );
}
