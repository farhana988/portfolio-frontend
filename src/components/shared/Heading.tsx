interface HeadingProps {
  ti1: string;
  ti2: string;
  ti3: string;
  subtitle?: string;
}

const Heading = ({ ti1, ti2, ti3, subtitle }: HeadingProps) => {
  return (
    <div
      className="flex flex-col w-full pl-3 lg:pl-9 mt-6 md:mt-12 lg:mt-20 mb-5
     "
    >
      <h1
        className="text-2xl xl:text-4xl font-semibold mb-4
       "
      >
        <span className="text-3xl xl:text-5xl ">{ti1}</span>
        <span>{ti2}</span>
        <span>{ti3}</span>
      </h1>
      <p
        className="text-xs lg:text-lg  text-center 
      font-thin"
      >
        {subtitle}
      </p>
    </div>
  );
};

export default Heading;
