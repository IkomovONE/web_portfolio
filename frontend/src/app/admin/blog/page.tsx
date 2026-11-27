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
import { NewPostImages } from "@/components/admin/NewPostImages";
import {
  deletePost,
  deletePostImage,
  savePost,
  savePostImage,
  uploadPostImage,
} from "@/app/admin/actions";
import { readContent } from "@/lib/db";
import { AdminStatus } from "@/components/admin/AdminStatus";

type AdminPageProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export const instant = false;

export default async function AdminBlogPage({ searchParams }: AdminPageProps) {
  const content = readContent();

  return (
    <>
      <AdminStatus searchParams={searchParams} />

      <EditorSection title="Blog posts" description="Separate body paragraphs with a blank line. Add pictures while creating a post or manage them after saving.">
        {content.posts.map((post) => (
          <Entry key={post.slug} title={post.title}>
            <form action={savePost}>
              <input type="hidden" name="originalSlug" value={post.slug} />
              <Fields>
                <Field label="Title" name="title" defaultValue={post.title} required />
                <Field label="Slug" name="slug" defaultValue={post.slug} required />
                <Field label="Date" name="date" type="date" defaultValue={post.date} required />
                <Field label="Source" name="source" defaultValue={post.source || ""} />
              </Fields>
              <div className="mt-5 space-y-5">
                <TextArea label="Excerpt" name="excerpt" defaultValue={post.excerpt} rows={4} required />
                <TextArea
                  label="Body"
                  name="body"
                  defaultValue={post.body.join("\n\n")}
                  rows={14}
                  help="Leave one blank line between paragraphs."
                  required
                />
              </div>
              <FormActions>
                <SubmitButton>Save post</SubmitButton>
              </FormActions>
            </form>
            <form action={deletePost} className="mt-3">
              <input type="hidden" name="slug" value={post.slug} />
              <SubmitButton
                variant="danger"
                pendingLabel="Deleting…"
                confirm="Delete this post and all of its pictures?"
              >
                Delete post
              </SubmitButton>
            </form>
            <ImageEditor
              images={post.images || []}
              identifierName="slug"
              identifier={post.slug}
              uploadAction={uploadPostImage}
              saveAction={savePostImage}
              deleteAction={deletePostImage}
            />
          </Entry>
        ))}
        <Entry title="Add post" open={content.posts.length === 0}>
          <form action={savePost}>
            <input type="hidden" name="originalSlug" value="" />
            <Fields>
              <Field label="Title" name="title" required />
              <Field label="Slug" name="slug" required />
              <Field label="Date" name="date" type="date" required />
              <Field label="Source" name="source" />
            </Fields>
            <div className="mt-5 space-y-5">
              <TextArea label="Excerpt" name="excerpt" rows={4} required />
              <TextArea
                label="Body"
                name="body"
                rows={14}
                help="Leave one blank line between paragraphs."
                required
              />
            </div>
            <NewPostImages />
            <FormActions>
              <SubmitButton>Add post</SubmitButton>
            </FormActions>
          </form>
        </Entry>
      </EditorSection>
    </>
  );
}
