"use client";

import { useRef, useState } from "react";

const MAX_INITIAL_IMAGES = 2;
const buttonStyle = "inline-flex w-fit items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";

export function NewPostImages() {
  const nextId = useRef(0);
  const [rows, setRows] = useState<number[]>([]);

  function addPicture() {
    nextId.current += 1;
    setRows((current) => [...current, nextId.current]);
  }

  return (
    <div className="mt-8 border-t border-hairline pt-6">
      <h3 className="text-sm font-medium">Pictures <span className="font-normal text-subtle">Optional</span></h3>
      <p className="mt-2 text-sm text-muted">Add up to two pictures now. You can add more after saving the post.</p>
      {rows.map((id, index) => (
        <div key={id} className="mt-5 border-t border-hairline pt-5">
          <div className="grid items-end gap-4 md:grid-cols-2">
            <label className="block space-y-2 text-sm font-medium">
              <span>Picture {index + 1}</span>
              <input
                type="file"
                name="newPostImage"
                accept="image/jpeg,image/png,image/webp"
                required
                className="block w-full rounded-md border border-hairline bg-background px-3 py-2 text-xs file:mr-3 file:rounded file:border-0 file:bg-tint file:px-3 file:py-1.5 file:text-xs"
              />
            </label>
            <label className="block space-y-2 text-sm font-medium">
              <span>Picture {index + 1} description</span>
              <input
                type="text"
                name="newPostImageAlt"
                required
                maxLength={500}
                placeholder="Describe what is visible"
                autoComplete="off"
                className="block w-full rounded-md border border-hairline bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle"
              />
            </label>
          </div>
          <button
            type="button"
            onClick={() => setRows((current) => current.filter((row) => row !== id))}
            className={`${buttonStyle} mt-3 border-hairline text-accent hover:bg-tint`}
          >
            Remove picture
          </button>
        </div>
      ))}
      {rows.length < MAX_INITIAL_IMAGES && (
        <button
          type="button"
          onClick={addPicture}
          className={`${buttonStyle} mt-5 border-hairline text-foreground hover:bg-tint`}
        >
          Add picture
        </button>
      )}
      <p className="mt-3 text-xs text-subtle">JPEG, PNG or WebP, up to 8 MB each. Pictures are resized and converted to WebP.</p>
    </div>
  );
}
