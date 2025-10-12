import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BlogCardProps } from "@/types/blog.interface";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const BlogCard = ({ blog, showReadMore = false }: BlogCardProps) => {
  const { admin, title, description, id } = blog || {};
  return (
    <Card>
      <CardHeader className="flex items-center gap-4">
        <Avatar>
          {admin.photo ? (
            <AvatarImage src={admin.photo} alt={admin.name} />
          ) : (
            <AvatarFallback>
              {admin.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          )}
        </Avatar>
        <div>
          <p className="text-sm font-medium">{admin.name}</p>
          <p className="text-xs text-muted-foreground">
            {new Date(blog.createdAt).toLocaleDateString()}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg font-bold break-words">{title}</CardTitle>
        <CardDescription className="break-words">{description}</CardDescription>

        {showReadMore && (
          <div className="mt-4 text-sm text-blue-600 hover:underline hover:underline-offset-4 flex items-center gap-1">
            <Link
              href={`/blog/${id}`}
              className="flex items-center justify-center gap-1"
            >
              Read More <ChevronRight size={14} />
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BlogCard;
