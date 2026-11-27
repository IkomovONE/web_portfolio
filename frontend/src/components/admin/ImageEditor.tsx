import Image from "next/image";
import { SubmitButton } from "@/components/SubmitButton";
import { Field } from "@/components/admin/FormControls";
import type { ProjectImage } from "@/data/portfolio";

type Action = (formData: FormData) => void | Promise<void>;

export function ImageEditor({
  images,
  identifierName,
  identifier,
  uploadAction,
  saveAction,
  deleteAction,
}: {
  images: ProjectImage[];
  identifierName: "id" | "slug";
  identifier: string | number;
  uploadAction: Action;
  saveAction: Action;
  deleteAction: Action;
}) {
  return (
    <div className="mt-8 border-t border-hairline pt-6">
      <h3 className="text-sm font-medium">Pictures</h3>
      {images.length > 0 && (
        <div className="mt-5 divide-y divide-hairline border-y border-hairline">
          {images.map((image) => (
            <div key={image.src} className="grid gap-5 py-5 sm:grid-cols-[8rem_1fr]">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-24 w-32 rounded-sm object-cover"
              />
              <div>
                <form action={saveAction} className="flex flex-wrap items-end gap-3">
                  <input type="hidden" name={identifierName} value={identifier} />
                  <input type="hidden" name="src" value={image.src} />
                  <div className="min-w-52 flex-1">
                    <Field label="Image description" name="alt" defaultValue={image.alt} required />
                  </div>
                  <SubmitButton variant="outline">Save description</SubmitButton>
                </form>
                <form action={deleteAction} className="mt-3">
                  <input type="hidden" name={identifierName} value={identifier} />
                  <input type="hidden" name="src" value={image.src} />
                  <SubmitButton variant="danger" pendingLabel="Deleting…" confirm="Delete this picture from the entry?">
                    Delete picture
                  </SubmitButton>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
      <form action={uploadAction} className="mt-5 grid items-end gap-4 md:grid-cols-[1fr_1fr_auto]">
        <input type="hidden" name={identifierName} value={identifier} />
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
        <Field label="Image description" name="alt" required placeholder="Describe what is visible" />
        <SubmitButton pendingLabel="Uploading…">Add picture</SubmitButton>
      </form>
      <p className="mt-3 text-xs text-subtle">JPEG, PNG or WebP, up to 8 MB. Pictures are resized and converted to WebP.</p>
    </div>
  );
}
