import Image from "../public/Image.svg";
import Button from "../public/Button.svg"
import arrowButton from "../public/arrowButton.svg"
import { Info } from "./components/info";

const services = [
  { name: "marketing" },
  { name: "website design" },
  { name: "branding" },
  { name: "website development" },
  { name: "mobile app development" },
  { name: "digital" }
];

export const HomePage = () => {
  return (
    <section className="mt-4 p-6" id="home">
      <div className="flex flex-col lg:flex-row gap-[20px]">
        {/* Left Column - Main Content */}
        <div className="flex-1 flex flex-col gap-[20px]">
          {/* Hero Section */}
          <div className="rounded-2xl border border-[#1C1C21] bg-[#1a1a1a] p-8 lg:p-12">
            <div className="flex flex-col gap-[20px]">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
                <h1 className="uppercase font-bold text-[48px] lg:text-[68px] leading-none tracking-tight text-white">
                  digital solutions
                </h1>
                <img src={Button} />
              </div>
              <h1 className="uppercase font-bold text-[48px] lg:text-[68px] leading-none tracking-tight text-white">
                that drive success
              </h1>
              <p className="text-[#676665] text-[16px] lg:text-[18px] max-w-[600px] mt-4">
                At NexGen, we believe in the transformative power of digital
                solutions. Our team of experts is dedicated to helping businesses
                like yours thrive in the fast-paced digital landscape.
              </p>
            </div>
          <div className="bg-[#0f0f0f] p-[20px] rounded-2xl border border-[#1C1C21] overflow-hidden mt-10">
            <div className="flex items-center gap-6 whitespace-nowrap">
              {services.map((service, index) => (
                <div key={index} className="flex items-center gap-6">
                  <h3 className="font-mono text-[#676665] text-[18px] uppercase">
                    {service.name}
                  </h3>
                  <span className="text-[#CE7D63] text-[24px]">•</span>
                </div>
              ))}
            </div>
          </div>
          </div>

          {/* Services Marquee */}
        </div>

        {/* Right Column - Project Card */}
        <div className="w-full lg:w-[400px] rounded-2xl border border-[#1C1C21] bg-[#1A1A1A] flex flex-col overflow-hidden">
          <div className="relative flex-1 bg-[#0a0a0a]">
            <img src={Image} className="w-full h-full object-cover rounded-lg" alt="Estatein Real Estate" />
            <img className="absolute top-0 right-0" src={arrowButton} />
          </div>
          <div className="bg-[#0f0f0f] p-[30px] border-t border-[#1C1C21]">
            <h3 className="text-[22px] font-semibold uppercase text-[#f9efec] mb-2">
              Estatein Real Estate
            </h3>
            <p className="text-[#676665] text-[16px]">Web Development.</p>
          </div>
        </div>
      </div>
      <Info />
    </section>
  );
};
