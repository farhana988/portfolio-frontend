import { ProjectCardProps } from "@/types/project.interface";

const ProjectChallengesFuture = ({ project }: ProjectCardProps) => {
  const { description, challenges, futurePlans } = project || {};
  return (
    <>
      {/* description */}
      <div className="text-sm lg:text-lg my-6 md:pr-10 ">
        <span className="text-lg xl:text-2xl font-semibold  opacity-85">
          Description: {}
        </span>{" "}
        <br />
        <p className="opacity-70 text-sm xl:text-lg mt-2">{description}</p>
      </div>

      {/* Challenges */}
      <div className="">
        <h3 className="text-lg xl:text-2xl font-semibold mb-2 opacity-85">
          Challenges:
        </h3>
        <ul className="list-disc pl-5">
          {challenges.map((challenge, index) => (
            <li key={index} className="text-sm xl:text-lg opacity-70 md:pr-10 ">
              {challenge}
            </li>
          ))}
        </ul>
      </div>

      {/* Future Plans */}
      {futurePlans && futurePlans.length > 0 && (
        <div className="lg:mt-6">
          <h3 className="text-lg xl:text-2xl font-semibold mb-2 opacity-85">
            Future Plans:
          </h3>
          <ul className="list-disc pl-5">
            {futurePlans.map((plan, index) => (
              <li
                key={index}
                className="text-sm xl:text-lg opacity-70 md:pr-10 "
              >
                {plan}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default ProjectChallengesFuture;
