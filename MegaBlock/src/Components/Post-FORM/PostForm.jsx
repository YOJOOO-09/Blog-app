import React, { useCallback, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import  appwriteServices from "../../appWrite/config"; // <- adjust if needed
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import RTE from "../RTE";
import Button from "../Button";
import Input from "../Input";
import Select from "../Select";

export default function PostForm({ post = null }) {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.user.userData);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      title: post?.title ?? "",
      slug: post?.slug ?? "",
      content: post?.content ?? "",
      status: post?.status ?? "active",
      image: null,
    },
  });

  // ----- slug from title -----
  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    return "";
  }, []);

  useEffect(() => {
    // live-update slug when title changes
    const subscription = watch((formValues, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(formValues.title), {
          shouldValidate: true,
        });
      }
    });
    return () => subscription.unsubscribe?.();
  }, [watch, setValue, slugTransform]);

  // ----- submit (create/update) -----
  const submit = async (data) => {
    try {
      let uploadedFileId;

      // If a new file was selected, upload it
      const newFile =
        data.image && data.image[0]
          ? await appwriteServices.uploadFile(data.image[0])
          : null;

      if (newFile?.$id) uploadedFileId = newFile.$id;

      if (post) {
        // UPDATE flow
        // If we uploaded a new image, delete the old one (if present)
        if (uploadedFileId && post.featuredImage) {
          try {
            await appwriteServices.deleteFile(post.featuredImage);
          } catch (e) {
            // non-fatal; continue
            console.warn("Failed to delete old file:", e);
          }
        }

        const updated = await appwriteServices.updatePost(post.$id, {
          title: data.title,
          slug: data.slug,
          content: data.content,
          status: data.status,
          featuredImage: uploadedFileId ?? post.featuredImage,
        });

        if (updated) navigate(`/post/${updated.slug}`);
      } else {
        // CREATE flow
        const created = await appwriteServices.createPost({
          title: data.title,
          slug: data.slug || slugTransform(data.title),
          content: data.content,
          status: data.status,
          featuredImage: uploadedFileId,
          userId: userData?.$id,
        });

        if (created) navigate(`/post/${created.slug}`);
      }
    } catch (err) {
      console.error(err);
      // You can surface this in UI if you keep an error state
      alert(err?.message || "Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-5"
      encType="multipart/form-data"
    >
      <Input
        label="Title"
        placeholder="Post title"
        {...register("title", { required: "Title is required" })}
      />

      <Input
        label="Slug"
        placeholder="post-slug"
        {...register("slug", { required: "Slug is required" })}
      />

      <Controller
        name="content"
        control={control}
        rules={{ required: "Content is required" }}
        render={({ field }) => (
          <RTE
            label="Content"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <Select
            label="Status"
            options={[
              { label: "Active", value: "active" },
              { label: "Draft", value: "draft" },
              { label: "Archived", value: "archived" },
            ]}
            value={field.value}
            onChange={(e) => field.onChange(e.target.value)}
          />
        )}
      />

      <Input
        label="Featured Image"
        type="file"
        accept="image/*"
        {...register("image")}
      />

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {post ? "Update Post" : "Create Post"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
