import Up from "./assets/Up.svg";
import { Container } from "./components/container";
import Zenith from "./assets/Zenith.svg";
import ZenithImage from "./assets/ZenithImage.svg";
import { Badge } from "./components/badge";
import MemberImagesOne from "./assets/MemberImagesOne.svg";
import MemberImagesTwo from "./assets/MemberImagesTwo.svg"
import Ecommerce from "./assets/Ecommerce.svg";
import A_aura from "./assets/A-aura.svg";

export const WorksPage = () => {
  return (
    <section id="projects" className="flex flex-col gap-2 mb-20">
      <div className="p-[50px] flex items-center justify-between bg-[#1A1A1A] rounded-2xl">
        <h1 className="uppercase font-semibold text-[48px]">our works</h1>
        <div className="flex items-center gap-2 cursor-pointer ">
          <img src={Up} />
          <span className="uppercase font-medium text-[#b3b3b2] text-[20px]">
            all works
          </span>
        </div>
      </div>
      <Container>
        <div className="flex flex-col gap-4">
          <div className="grid lg:grid-cols-3 grid-row-3 lg:grid-row-1 gap-2">
            <div className="bg-[#1a1a1a] rounded-2xl flex-1 py-[60px] pl-[40px] pr-[40px] flex flex-col gap-12">
              <div className="flex justify-between">
                <div className="gap-5 flex items-center">
                  <img src={Zenith} />
                  <span className="uppercase text-[#f9efec] text-[24px] font-medium">
                    Zenith Fitness App
                  </span>
                </div>
                <div className="flex gap-2 items-center">
                  <img src={Up} />
                  <span className="uppercase text-[#b3b3b2] text-[20px] font-medium">
                    details
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Badge
                  dot={true}
                  mutedText="Category"
                  textForDot="Mobile App Development"
                />
                <Badge
                  dot={true}
                  mutedText="Time Taken"
                  textForDot="6 months"
                />
              </div>
              <div className="w-full max-w-[500px]">
                <span className="text-[18px] text-[#b3b3b2]">
                  An all-in-one health and wellness app that offers personalized
                  fitness plans, nutrition guidance, and virtual workout
                  classes.
                </span>
              </div>
            </div>
            <div>
              <img className="mx-auto lg:pt-10" src={ZenithImage} />
            </div>
            <div className="flex flex-col gap-4">
              <div className="bg-[#1A1A1A] p-[40px] rounded-[14px] flex flex-col gap-5">
                <span className="uppercase font-medium text-[18px] #FFFFFF">
                  technologies used
                </span>
                <div className="flex gap-4 flex-wrap">
                  <Badge dot={false} textWithoutDot="React Native" />
                  <Badge dot={false} textWithoutDot="Firebase" />
                  <Badge dot={false} textWithoutDot="Redux" />
                  <Badge dot={false} textWithoutDot="REST API" />
                  <Badge dot={false} textWithoutDot="Mongo DB" />
                </div>
              </div>
              <div className="rounded-[14px] py-[20px] px-[40px] flex justify-between items-center bg-[#1A1A1A]">
                <h3 className="uppercase font-medium text-[18px]">
                  team members
                </h3>
                <img src={MemberImagesOne} />
              </div>
              <div className="w-full">
                <button className="uppercase w-full font-medium py-[18px] px-[24px] text-[18px] text-[#0f0f0f] bg-[#ce7d63] rounded-[12px] transition cursor-pointer hover:opacity-80">
                  book a call
                </button>
              </div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 grid-row-3  lg:grid-row-1 gap-2">
            <div className="bg-[#1a1a1a] rounded-2xl flex-1 py-[60px] px-[40px] flex flex-col gap-12">
              <div className="flex justify-between">
                <div className="gap-5 flex items-center">
                  <img src={A_aura} />
                  <span className="uppercase text-[#f9efec] text-[24px] font-medium">
                    a-aura ecommerce
                  </span>
                </div>
                <div className="flex gap-2 items-center">
                  <img src={Up} />
                  <span className="uppercase text-[#b3b3b2] text-[20px] font-medium">
                    details
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Badge
                  dot={true}
                  mutedText="Category"
                  textForDot="Web Design & Development"
                />
                <Badge
                  dot={true}
                  mutedText="Time Taken"
                  textForDot="3 months"
                />
              </div>
              <div className="w-full max-w-[500px]">
                <span className="text-[18px] text-[#b3b3b2]">
                  A complete overhaul of a corporate website to enhance its
                  brand identity and user experience.
                </span>
              </div>
            </div>
            <div>
              <img className="mx-auto lg:pt-10" src={Ecommerce} />
            </div>
            <div className="flex flex-col flex-1 gap-4">
              <div className="bg-[#1A1A1A] p-[40px] rounded-[14px] flex flex-col gap-5">
                <span className="uppercase font-medium text-[18px] #FFFFFF">
                  technologies used
                </span>
                <div className="flex gap-4 flex-wrap">
                  <Badge dot={false} textWithoutDot="WordPress" />
                  <Badge dot={false} textWithoutDot="PHP" />
                  <Badge dot={false} textWithoutDot="HTML5" />
                  <Badge dot={false} textWithoutDot="CSS3" />
                  <Badge dot={false} textWithoutDot="JavaScript" />
                </div>
              </div>
              <div className="rounded-[14px] py-[20px] px-[40px] flex justify-between items-center bg-[#1A1A1A]">
                <h3 className="uppercase font-medium text-[18px]">
                  team members
                </h3>
                <img src={MemberImagesTwo} />
              </div>
              <div className="w-full">
                <button className="uppercase w-full font-medium py-[18px] px-[24px] text-[18px] text-[#0f0f0f] bg-[#ce7d63] rounded-[12px] transition cursor-pointer hover:opacity-80">
                  book a call
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
