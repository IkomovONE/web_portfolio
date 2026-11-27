"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAuthor } from "@/lib/auth";
import type { SiteContent } from "@/lib/content";
import { readContent, updateContent } from "@/lib/db";
import { removeStoredImage, storeImage } from "@/lib/media";

function text(formData: FormData, key: string, required = true, max = 20000) {
  const value = String(formData.get(key) || "").trim();
  if (required && !value) throw new Error(`Fill in ${key.replaceAll("-", " ")}.`);
  if (value.length > max) throw new Error(`${key.replaceAll("-", " ")} is too long.`);
  return value;
}

function indexOf(formData: FormData, length: number, key = "index") {
  const index = Number(text(formData, key));
  if (!Number.isInteger(index) || index < 0 || index >= length) throw new Error("This entry no longer exists.");
  return index;
}

function numericId(formData: FormData) {
  const raw = text(formData, "id", false);
  if (raw === "") return null;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid entry identifier.");
  return id;
}

function nextId(items: { id: number }[]) {
  return Math.max(0, ...items.map((item) => item.id)) + 1;
}

function commaList(formData: FormData, key: string) {
  return text(formData, key, false).split(",").map((value) => value.trim()).filter(Boolean);
}

function lines(formData: FormData, key: string) {
  return text(formData, key).split(/\r?\n/).map((value) => value.trim()).filter(Boolean);
}

function paragraphs(formData: FormData, key: string) {
  return text(formData, key).split(/\r?\n\s*\r?\n/).map((value) => value.trim()).filter(Boolean);
}

// Images are decoded outside the write transaction so SQLite is not locked
// while Sharp processes an upload.
async function editorAction(section: string, change: (content: SiteContent) => void, message = "Changes saved.") {
  await requireAuthor();

  try {
    updateContent(change);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "The change could not be saved.";
    redirect(`/admin/${section}?error=${encodeURIComponent(detail)}`);
  }

  revalidatePath("/", "layout");
  redirect(`/admin/${section}?message=${encodeURIComponent(message)}`);
}

export async function saveProfile(formData: FormData) {
  await editorAction("home", (content) => {
    const info = content.personalInfo;
    info.name = text(formData, "name");
    info.title = text(formData, "title");
    info.tagline = text(formData, "tagline");
    info.email = text(formData, "email");
    info.phone = text(formData, "phone", false);
    info.github = text(formData, "github", false);
    info.linkedin = text(formData, "linkedin", false);
    info.location = text(formData, "location");
  });
}

export async function uploadAvatar(formData: FormData) {
  await requireAuthor();
  const file = formData.get("image");
  if (!(file instanceof File)) redirect("/admin/home?error=Choose%20an%20image.");
  let previous = "";
  try {
    const image = await storeImage(file);
    previous = readContent().personalInfo.avatar;
    updateContent((content) => {
      content.personalInfo.avatar = image.src;
      content.personalInfo.avatarWidth = image.width;
      content.personalInfo.avatarHeight = image.height;
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Upload failed.";
    redirect(`/admin/home?error=${encodeURIComponent(detail)}`);
  }
  await removeStoredImage(previous);
  revalidatePath("/", "layout");
  redirect("/admin/home?message=Profile%20picture%20updated.");
}

export async function saveNowItem(formData: FormData) {
  await editorAction("home", (content) => {
    const item = { label: text(formData, "label"), text: text(formData, "text") };
    const id = text(formData, "index", false);
    if (id === "") content.nowItems.push(item);
    else content.nowItems[indexOf(formData, content.nowItems.length)] = item;
  });
}

export async function deleteNowItem(formData: FormData) {
  await editorAction("home", (content) => {
    content.nowItems.splice(indexOf(formData, content.nowItems.length), 1);
  }, "Now item deleted.");
}

export async function saveAbout(formData: FormData) {
  await editorAction("about", (content) => {
    content.about.description = text(formData, "description");
  });
}

export async function saveFocus(formData: FormData) {
  await editorAction("about", (content) => {
    const item = { title: text(formData, "title"), detail: text(formData, "detail") };
    if (text(formData, "index", false) === "") content.about.focus.push(item);
    else content.about.focus[indexOf(formData, content.about.focus.length)] = item;
  });
}

export async function deleteFocus(formData: FormData) {
  await editorAction("about", (content) => {
    content.about.focus.splice(indexOf(formData, content.about.focus.length), 1);
  }, "Focus area deleted.");
}

export async function saveExperience(formData: FormData) {
  await editorAction("about", (content) => {
    const id = numericId(formData);
    const item = {
      id: id ?? nextId(content.experience),
      role: text(formData, "role"),
      company: text(formData, "company"),
      period: text(formData, "period"),
      location: text(formData, "location"),
      description: lines(formData, "description"),
    };
    const index = id === null ? -1 : content.experience.findIndex((entry) => entry.id === id);
    if (index === -1) content.experience.unshift(item);
    else content.experience[index] = item;
  });
}

export async function deleteExperience(formData: FormData) {
  await editorAction("about", (content) => {
    const id = Number(text(formData, "id"));
    content.experience = content.experience.filter((item) => item.id !== id);
  }, "Experience deleted.");
}

export async function saveEducation(formData: FormData) {
  await editorAction("about", (content) => {
    const item = {
      degree: text(formData, "degree"),
      school: text(formData, "school"),
      year: text(formData, "year"),
    };
    if (text(formData, "index", false) === "") content.about.education.push(item);
    else content.about.education[indexOf(formData, content.about.education.length)] = item;
  });
}

export async function deleteEducation(formData: FormData) {
  await editorAction("about", (content) => {
    content.about.education.splice(indexOf(formData, content.about.education.length), 1);
  }, "Education deleted.");
}

export async function saveSkills(formData: FormData) {
  await editorAction("about", (content) => {
    content.skills = {
      frontend: commaList(formData, "frontend"),
      backend: commaList(formData, "backend"),
      devops: commaList(formData, "devops"),
      tools: commaList(formData, "tools"),
    };
    content.exploring = commaList(formData, "exploring");
  });
}

export async function saveLanguage(formData: FormData) {
  await editorAction("about", (content) => {
    const item = { name: text(formData, "name"), level: text(formData, "level") };
    if (text(formData, "index", false) === "") content.languages.push(item);
    else content.languages[indexOf(formData, content.languages.length)] = item;
  });
}

export async function deleteLanguage(formData: FormData) {
  await editorAction("about", (content) => {
    content.languages.splice(indexOf(formData, content.languages.length), 1);
  }, "Language deleted.");
}

export async function saveProject(formData: FormData) {
  await editorAction("projects", (content) => {
    const id = numericId(formData);
    const item = {
      id: id ?? nextId(content.projects),
      title: text(formData, "title"),
      description: text(formData, "description"),
      tags: commaList(formData, "tags"),
      github: text(formData, "github", false),
      demo: text(formData, "demo", false),
      images: id === null ? [] : content.projects.find((project) => project.id === id)?.images || [],
    };
    const index = id === null ? -1 : content.projects.findIndex((project) => project.id === id);
    if (index === -1) content.projects.unshift(item);
    else content.projects[index] = item;
  });
}

export async function deleteProject(formData: FormData) {
  await requireAuthor();
  const id = Number(text(formData, "id"));
  const project = readContent().projects.find((item) => item.id === id);
  updateContent((content) => {
    content.projects = content.projects.filter((item) => item.id !== id);
  });
  if (project) await Promise.all(project.images.map((image) => removeStoredImage(image.src)));
  revalidatePath("/", "layout");
  redirect("/admin/projects?message=Project%20deleted.");
}

export async function uploadProjectImage(formData: FormData) {
  await requireAuthor();
  const id = Number(text(formData, "id"));
  const file = formData.get("image");
  if (!(file instanceof File)) redirect("/admin/projects?error=Choose%20an%20image.");
  try {
    const image = await storeImage(file);
    image.alt = text(formData, "alt");
    updateContent((content) => {
      const project = content.projects.find((item) => item.id === id);
      if (!project) throw new Error("This project no longer exists.");
      project.images.push(image);
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Upload failed.";
    redirect(`/admin/projects?error=${encodeURIComponent(detail)}`);
  }
  revalidatePath("/", "layout");
  redirect("/admin/projects?message=Picture%20added.");
}

export async function saveProjectImage(formData: FormData) {
  await editorAction("projects", (content) => {
    const id = Number(text(formData, "id"));
    const src = text(formData, "src");
    const image = content.projects.find((item) => item.id === id)?.images.find((item) => item.src === src);
    if (!image) throw new Error("This picture no longer exists.");
    image.alt = text(formData, "alt");
  });
}

export async function deleteProjectImage(formData: FormData) {
  await requireAuthor();
  const id = Number(text(formData, "id"));
  const src = text(formData, "src");
  updateContent((content) => {
    const project = content.projects.find((item) => item.id === id);
    if (project) project.images = project.images.filter((image) => image.src !== src);
  });
  await removeStoredImage(src);
  revalidatePath("/", "layout");
  redirect("/admin/projects?message=Picture%20deleted.");
}

export async function saveReference(formData: FormData) {
  await editorAction("references", (content) => {
    const item = {
      name: text(formData, "name"),
      role: text(formData, "role"),
      text: text(formData, "text"),
    };
    if (text(formData, "index", false) === "") content.recommendations.unshift(item);
    else content.recommendations[indexOf(formData, content.recommendations.length)] = item;
  });
}

export async function deleteReference(formData: FormData) {
  await editorAction("references", (content) => {
    content.recommendations.splice(indexOf(formData, content.recommendations.length), 1);
  }, "Reference deleted.");
}

export async function savePost(formData: FormData) {
  await requireAuthor();
  const uploadedImages: Awaited<ReturnType<typeof storeImage>>[] = [];

  try {
    const originalSlug = text(formData, "originalSlug", false);
    const post = {
      slug: text(formData, "slug"),
      title: text(formData, "title"),
      excerpt: text(formData, "excerpt"),
      date: text(formData, "date"),
      source: text(formData, "source", false),
      body: paragraphs(formData, "body"),
    };

    if (!originalSlug) {
      const files = formData.getAll("newPostImage").filter(
        (value): value is File => value instanceof File && value.size > 0,
      );
      const descriptions = formData.getAll("newPostImageAlt").map((value) => String(value).trim());
      if (files.length > 2) throw new Error("Add up to two pictures when creating a post.");
      if (files.length !== descriptions.length || descriptions.some((description) => !description)) {
        throw new Error("Add a description for every picture.");
      }
      if (descriptions.some((description) => description.length > 500)) {
        throw new Error("Image descriptions must be 500 characters or fewer.");
      }

      for (const [index, file] of files.entries()) {
        const image = await storeImage(file);
        image.alt = descriptions[index];
        uploadedImages.push(image);
      }
    }

    updateContent((content) => {
      const item = {
        ...post,
        images: originalSlug ? content.posts.find((entry) => entry.slug === originalSlug)?.images || [] : uploadedImages,
      };
      if (content.posts.some((entry) => entry.slug === item.slug && entry.slug !== originalSlug)) {
        throw new Error("Another post already uses this slug.");
      }
      const index = originalSlug ? content.posts.findIndex((entry) => entry.slug === originalSlug) : -1;
      if (index === -1) content.posts.unshift(item);
      else content.posts[index] = item;
      content.posts.sort((a, b) => b.date.localeCompare(a.date));
    });
  } catch (error) {
    await Promise.allSettled(uploadedImages.map((image) => removeStoredImage(image.src)));
    const detail = error instanceof Error ? error.message : "The post could not be saved.";
    redirect(`/admin/blog?error=${encodeURIComponent(detail)}`);
  }

  revalidatePath("/", "layout");
  redirect("/admin/blog?message=Changes%20saved.");
}

export async function deletePost(formData: FormData) {
  await requireAuthor();
  const slug = text(formData, "slug");
  const post = readContent().posts.find((item) => item.slug === slug);
  updateContent((content) => {
    content.posts = content.posts.filter((item) => item.slug !== slug);
  });
  if (post?.images) await Promise.all(post.images.map((image) => removeStoredImage(image.src)));
  revalidatePath("/", "layout");
  redirect("/admin/blog?message=Post%20deleted.");
}

export async function uploadPostImage(formData: FormData) {
  await requireAuthor();
  const slug = text(formData, "slug");
  const file = formData.get("image");
  if (!(file instanceof File)) redirect("/admin/blog?error=Choose%20an%20image.");
  try {
    const image = await storeImage(file);
    image.alt = text(formData, "alt");
    updateContent((content) => {
      const post = content.posts.find((item) => item.slug === slug);
      if (!post) throw new Error("Save the post before adding pictures.");
      post.images ??= [];
      post.images.push(image);
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Upload failed.";
    redirect(`/admin/blog?error=${encodeURIComponent(detail)}`);
  }
  revalidatePath("/", "layout");
  redirect("/admin/blog?message=Picture%20added.");
}

export async function savePostImage(formData: FormData) {
  await editorAction("blog", (content) => {
    const slug = text(formData, "slug");
    const src = text(formData, "src");
    const image = content.posts.find((item) => item.slug === slug)?.images?.find((item) => item.src === src);
    if (!image) throw new Error("This picture no longer exists.");
    image.alt = text(formData, "alt");
  });
}

export async function deletePostImage(formData: FormData) {
  await requireAuthor();
  const slug = text(formData, "slug");
  const src = text(formData, "src");
  updateContent((content) => {
    const post = content.posts.find((item) => item.slug === slug);
    if (post?.images) post.images = post.images.filter((image) => image.src !== src);
  });
  await removeStoredImage(src);
  revalidatePath("/", "layout");
  redirect("/admin/blog?message=Picture%20deleted.");
}
