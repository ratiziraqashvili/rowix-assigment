import Up from "./assets/Up.svg";
import { Container } from "./components/container";
import { Header } from "./components/header";

export const ReasonsPage = () => {
  return (
    <Container>
     <Header heading={"Reasons to Choose NexGen for Your Digital Journey"} />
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
    </Container>
  );
};
