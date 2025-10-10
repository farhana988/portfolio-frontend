import { Github, Facebook, Linkedin,  } from "lucide-react";

const socialLinks = [
  {
    href: "https://github.com/farhana988",
    icon: <Github />,
    label: "GitHub",
  },
  {
    href: "https://www.facebook.com",
    icon: <Facebook />,
    label: "Facebook",
  },
  // {
  //   href: "https://discord.com/users/hana5081",
  //   icon: <Discord />,
  //   label: "Discord",
  // },
  {
    href: "https://www.linkedin.com/in/fatema-farhana/",
    icon: <Linkedin />,
    label: "LinkedIn",
  },
];

const SocialLinks = () => {
  return (
    <div className="flex gap-3 mt-3 text-black">
      {socialLinks.map(({ href, icon, label }, index) => (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="animate-pulse 
          rounded-full w-8 h-8 lg:w-16 lg:h-16
          text-2xl lg:text-4xl 2xl:text-3xl relative"
        >
          {icon}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
