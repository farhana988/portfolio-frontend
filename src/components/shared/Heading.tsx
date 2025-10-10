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
     font-lobster "
    >
      <h1
        className="text-2xl md:text-4xl xl:text-6xl font-semibold mb-4
       text-lbtnHvr dark:text-dbtnHvr"
      >
        <span className="text-3xl md:text-5xl xl:text-7xl ">{ti1}</span>
        <span className="text-dark dark:text-ivory">{ti2}</span>
        <span>{ti3}</span>
      </h1>
      <p
        className="text-xs lg:text-lg text-lbtnHvr text-center 
      font-thin"
      >
        {subtitle}
      </p>
    </div>
  );
};

export default Heading;
