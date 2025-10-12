"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchBlogs } from "@/lib/api/blog";
import { IBlog } from "@/types/blog.interface";
import BlogAction from "../modules/dashboard/blog/BlogAction";
import { useEffect, useState } from "react";

const BlogTable = () => {
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  useEffect(() => {
    const getBlogs = async () => {
      const data = await fetchBlogs();
      setBlogs(data);
    };

    getBlogs();
  }, []);

  const handleDeleteFromList = (id: number) => {
    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id));
  };

  return (
    <div className="w-full lg:max-w-[730px] xl:max-w-[1110px] 2xl:max-w-[1270px] overflow-x-scroll">
      <Table className="table-auto">
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {blogs.map((blog: IBlog) => (
            <TableRow key={blog.id}>
              <TableCell>{blog.title}</TableCell>
              <TableCell>{blog.description.slice(0, 50)}...</TableCell>
              <TableCell>
                {new Date(blog.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell className="flex gap-4">
                <BlogAction blog={blog} onDelete={handleDeleteFromList} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default BlogTable;
