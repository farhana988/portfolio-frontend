"use client";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IBlog } from "@/types/blog.interface";
import { useBlog } from "@/hooks/useBlog";
import { BLOG_TABLE_HEADERS } from "@/data/tableData";
import BlogTableRow from "../modules/dashboard/blog/BlogTableRow";

const BlogTable = () => {
  const { blogs, removeBlogById } = useBlog();

  return (
    <div
      className="w-full lg:max-w-[730px] xl:max-w-[1110px] 2xl:max-w-[1270px] 
    overflow-x-scroll mt-10"
    >
      <Table className="table-auto">
        <TableHeader>
          <TableRow>
            {BLOG_TABLE_HEADERS.map((header) => (
              <TableHead key={header}>{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {blogs.map((blog: IBlog) => (
            <BlogTableRow key={blog.id} blog={blog} onDelete={removeBlogById} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default BlogTable;
