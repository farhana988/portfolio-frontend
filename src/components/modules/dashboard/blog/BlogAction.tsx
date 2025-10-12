"use client";
import { deleteBlog } from "@/lib/api/blog";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { BlogCardProps } from "@/types/blog.interface";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
interface BlogActionProps extends BlogCardProps {
  onDelete: (id: number) => void;
}
const BlogAction = ({ blog, onDelete }: BlogActionProps) => {
  const router = useRouter();
  const handleDelete = async (id: number) => {
    try {
      await deleteBlog(id);
      onDelete(id);
      showSuccessToast("Blog deleted", "The blog was deleted successfully.");
    } catch (error) {
      console.error("Failed to delete blog:", error);
      showErrorToast(
        "Deletion failed",
        "There was an error deleting the blog."
      );
    }
  };

  const handleEdit = () => {
    router.push(`/dashboard/edit-blog/${blog.id}`);
  };

  return (
    <>
      <button
        type="button"
        className=" text-blue-600 hover:bg-blue-100 transition"
        onClick={handleEdit}
      >
        <Edit size={16} />
      </button>
      <button
        type="button"
        className="  text-red-600 hover:bg-red-100 transition"
        onClick={() => handleDelete(blog.id)}
      >
        <Trash2 size={16} />
      </button>
    </>
  );
};

export default BlogAction;
