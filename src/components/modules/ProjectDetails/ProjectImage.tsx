import { ProjectCardProps } from "@/types/project.interface";
import Image from "next/image";

const ProjectImage = ({ project }: ProjectCardProps) => {
  const { thumbnail, name } = project || {};
  return (
    <>
      <div
        className="w-full overflow-hidden 
        max-w-[340px] md:max-w-[680px] lg:max-w-[603px] xl:max-w-[800px]
                h-[168px] md:h-[340px] lg:h-[303px] xl:h-[398px] relative"
      >
        <Image
          className="object-cover w-full  rounded-2xl "
          fill
          src={thumbnail}
          alt={name}
        />
        {/* Black overlay */}
        <div className="absolute inset-0 bg-black opacity-40 rounded-2xl pointer-events-none"></div>
      </div>
    </>
  );
};

export default ProjectImage;
