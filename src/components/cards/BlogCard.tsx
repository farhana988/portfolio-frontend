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

const BlogCard = ({
  blog,
  showReadMore = false,
  isDetailsPage = false,
  isAdminInfo = false,
}: BlogCardProps) => {
  const { admin, title, description, id, thumbnail } = blog || {};

  return (
    <Card className={`${!isAdminInfo ? "pt-0" : ""}`}>
      {!isAdminInfo && (
        <div
          className={`relative rounded-t-xl w-full ${
            isDetailsPage ? "h-60 md:h-80 lg:h-[400px]" : "md:h-40 h-52 xl:h-48"
          }`}
          style={{
            backgroundImage: `url(${thumbnail})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      )}
      {(isDetailsPage || isAdminInfo) && (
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
      )}
      <CardContent>
        <CardTitle className="text-lg font-bold break-words">{title}</CardTitle>
        {!isAdminInfo && (
          <CardDescription className="break-words">
            {description}
          </CardDescription>
        )}
        {(showReadMore || isAdminInfo) && (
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
