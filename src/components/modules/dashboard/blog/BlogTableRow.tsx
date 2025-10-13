import { TableCell, TableRow } from "@/components/ui/table";
import { IBlog } from "@/types/blog.interface";
import React from "react";
import BlogAction from "./BlogAction";

const BlogTableRow = ({
  blog,
  onDelete,
}: {
  blog: IBlog;
  onDelete: (id: number) => void;
}) => {
  const { id, title, description, thumbnail } = blog || {};
  return (
    <TableRow key={id}>
      <TableCell>{title}</TableCell>
      <TableCell>{description.slice(0, 50)}...</TableCell>
      <TableCell>{thumbnail.slice(0, 50)}...</TableCell>
      <TableCell>{new Date(blog.createdAt).toLocaleDateString()}</TableCell>
      <TableCell className="flex gap-4">
        <BlogAction blog={blog} onDelete={onDelete} />
      </TableCell>
    </TableRow>
  );
};

export default BlogTableRow;
