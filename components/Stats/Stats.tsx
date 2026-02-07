import { stats } from "@/constant/stats";

const Stats = () => {
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5">
      <hr className="mb-10 text-tetiary" />
      <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-col-4 xl:grid-cols-5 w-full justify-center place-items-center items-center not-md:gap-7 gap-5 relative">
        {stats.map((stat, index) => (
          <div
            className="flex items-center gap-2 justify-center w-full "
            key={index}
          >
            {stat.icon}
            <h3 className="text-xl md:text-3xl lg:text-4xl font-bold">
              {stat.value}
            </h3>
            <div className=" flex flex-col justify-center">
              <p className="font-light text-sm">{stat.label1}</p>
              <p className="font-light text-sm">{stat.label2}</p>
            </div>
          </div>
        ))}
      </div>
      <hr className="mt-10 text-tetiary" />
    </section>
  );
};

export default Stats;
