import Up from "./assets/Up.svg";

export const ReasonsPage = () => {
  return (
    <div className="rounded-2xl border border-[#1f1f1f] flex flex-col gap-4 p-4 mt-22">
      <div className="py-[50px] pr-[300px] pl-[50px] bg-[#1A1A1A] rounded-2xl">
        <h1 className="font-semibold text-[48px] uppercase text-[#f9efec] 2xl:whitespace-nowrap">
          Reasons to Choose NexGen for Your Digital Journey
        </h1>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="bg-[#1A1A1A] rounded-2xl p-[40px] space-y-7">
          <h2 className="font-medium text-[30px] uppercase">
            Expertise in Cutting-Edge Technologies
          </h2>
          <p className="text-[#b3b3b2] text-[18px]">
            NexGen ensures your projects are powered by state-of-the-art
            technologies, guaranteeing innovation and future-proof solutions.
          </p>
          <div className="flex items-center gap-4 cursor-pointer pt-14">
            <img src={Up} />
            <span className="text-[#b3b3b2] text-[18px]">Learn More</span>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[40px] space-y-7">
          <h2 className="font-medium text-[30px] uppercase">
            Proven Track Record of Success
          </h2>
          <p className="text-[#b3b3b2] text-[18px]">
            NexGen demonstrates a consistent ability to meet and exceed client
            expectations, providing reliable and effective web solutions
            tailored to diverse needs.
          </p>
          <div className="flex items-center gap-4 cursor-pointer pt-14">
            <img src={Up} />
            <span className="text-[#b3b3b2] text-[18px]">Learn More</span>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[40px] space-y-7">
          <h2 className="font-medium text-[30px] uppercase pb-11">
            Client-Centric Approach
          </h2>
          <p className="text-[#b3b3b2] text-[18px]">
            At NexGen, we prioritize understanding our clients' unique
            requirements, fostering transparent communication throughout the
            development process.
          </p>
          <div className="flex items-center gap-4 cursor-pointer pt-7">
            <img src={Up} />
            <span className="text-[#b3b3b2] text-[18px]">Learn More</span>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[40px] space-y-7">
          <h2 className="font-medium text-[30px] uppercase">
            Dedicated Team of Professionals
          </h2>
          <p className="text-[#b3b3b2] text-[18px]">
            Our professionals bring a wealth of expertise to the table, ensuring
            the delivery of top-notch, scalable, and secure web solutions for
            your business.
          </p>
          <div className="flex items-center gap-4 cursor-pointer pt-14">
            <img src={Up} />
            <span className="text-[#b3b3b2] text-[18px]">Learn More</span>
          </div>
        </div>
      </div>
    </div>
  );
};
