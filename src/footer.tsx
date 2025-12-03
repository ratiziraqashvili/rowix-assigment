import Instagram from "./assets/Instagram.svg";
import Twitter from "./assets/Twitter.svg";
import Dribbble from "./assets/Dribbble.svg";
import Behance from "./assets/Behance.svg";
import Up from "./assets/Up.svg";
import { AppCard } from "./components/app-card";

export const Footer = () => {
  return (
    <footer className="mt-5 flex flex-col lg:flex-row gap-[20px] mb-14">
      <div className="grid grid-rows-2 grid-cols-2 gap-[20px] max-w-[748px]">
        <AppCard
          appPhoto={Instagram}
          appName="Instagram"
          description="Share visually appealing snippets of our latest web projects."
        />
        <AppCard
          appPhoto={Twitter}
          appName="Twitter"
          description="Tweet about interesting coding challenges you've overcome."
        />
        <AppCard
          appPhoto={Dribbble}
          appName="Dribbble"
          description="Showcase design elements of our web projects."
        />
        <AppCard
          appPhoto={Behance}
          appName="Behance"
          description="Create detailed presentations for our projects."
        />
      </div>
      <div className="flex-1 grid grid-row gap-[20px]">
        <div className="p-[60px] bg-[#1a1a1a] rounded-[20px] flex gap-[60px]  w-full">
          <div className="flex flex-col gap-[30px]">
            <h2 className="font-[Roboto_Mono] font-bold text-[#f3dfd8] text-[22px]">
              Home
            </h2>
            <span className="text-[#81807e] text-[18px]">Why Us</span>
            <span className="text-[#81807e] text-[18px]">About Us</span>
            <span className="text-[#81807e] text-[18px]">Testimonials</span>
            <span className="text-[#81807e] text-[18px]">FAQ's</span>
          </div>
          <div className="flex flex-col gap-[30px]">
            <h2 className="font-[Roboto_Mono] font-bold text-[#f3dfd8] text-[22px]">
              Services
            </h2>
            <span className="text-[#81807e] text-[18px]">Web Development</span>
            <span className="text-[#81807e] text-[18px]">App Development</span>
            <span className="text-[#81807e] text-[18px]">Web Design</span>
            <span className="text-[#81807e] text-[18px] whitespace-nowrap">
              Digital Marketing
            </span>
          </div>
          <div className="flex flex-col gap-[30px]">
            <h2 className="font-[Roboto_Mono] font-bold text-[#f3dfd8] text-[22px]">
              Projects
            </h2>
            <span className="text-[#81807e] text-[18px]">Klothink</span>
            <span className="text-[#81807e] text-[18px]">Zenith</span>
            <span className="text-[#81807e] text-[18px]">Novus</span>
            <span className="text-[#81807e] text-[18px]">Apex</span>
          </div>
          <div className="flex flex-col gap-[30px]">
            <h2 className="font-[Roboto_Mono] font-bold text-[#f3dfd8] text-[22px]">
              Blogs
            </h2>
            <span className="text-[#81807e] text-[18px]">Business</span>
            <span className="whitespace-nowrap">
              <span className="text-[#81807e] text-[18px]">Design </span>
              <span className="py-[4px] px-[12px] bg-[#262626] border-[1px] border-[#333333] rounded-[6px]">
                Soon
              </span>
            </span>
            <span className="whitespace-nowrap">
              <span className="text-[#81807e] text-[18px]">Development </span>
              <span className="py-[4px] px-[12px] bg-[#262626] border-[1px] border-[#333333] rounded-[6px]">
                Soon
              </span>
            </span>
          </div>
        </div>
        <div className="p-[50px] bg-[#1a1a1a] rounded-[20px] flex items-center gap-[50px] flex gap-[20px]">
          <div className="flex flex-col gap-[10px]">
            <h3 className="font-[Roboto_Mono] uppercase text-[18px] text-[#676665]">
              newsletter
            </h3>
            <h2 className="uppercase text-[30px] font-medium text-[#f9efec]">
              Subscribe To our Newsletter
            </h2>
          </div>
          <div className="flex h-[63px] gap-[20px] w-[466px]">
            <input
              placeholder="Enter your email"
              className="border-b-[1px] border-[#333333] py-[1px] px-[20px] placeholder-[#676665] placeholder:text-[18px] w-[394px]"
            />
            <img src={Up} />
          </div>
        </div>
        <div className="p-[50px] bg-[#1a1a1a] rounded-[20px] flex items-center justify-center">
          <span className="font-[Roboto_Mono] text-[18px] text-[#b3b3b2] whitespace-nowrap">
            © 2024 NextGen. All rights reserved.
          </span>
          <span className="font-[Roboto_Mono] text-[18px] text-[#b3b3b2] whitespace-nowrap">
            Terms & Conditions Privacy Policy
          </span>
        </div>
      </div>
    </footer>
  );
};
