import { Container } from "./components/container";
import { Header } from "./components/header";
import WebDesign from "./assets/WebDesign.svg";
import Up from "./assets/Up.svg";
import MobileDev from "./assets/mobileDev.svg";
import WebDev from "./assets/webDev.svg";
import DigitalMarketing from "./assets/digitalMarketing.svg";

export const ServicesPage = () => {
  return (
    <Container>
      <Header heading="our services" />
      <div id="services" className="grid lg:grid-cols-2 lg:grid-rows-2 gap-4">
        <div className="bg-[#1A1A1A] rounded-2xl p-[80px] flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <img src={WebDesign} />
              <span className="uppercase font-medium text-[30px] text-[#F9EFEC]">
                web design
              </span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Up} />
              <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
                book a call
              </span>
            </div>
          </div>
          <div>
            <p className="text-[#b3b3b2] text-[18px]">
              Our Web Design service is all about creating visually stunning and
              user-friendly websites that leave a lasting.
            </p>
          </div>
          <div className="flex justify-end">
            <h2 className="uppercase font-medium text-[30px] pt-11">
              starts from $1,500
            </h2>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[80px] flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <img src={MobileDev} />
              <span className="uppercase font-medium text-[30px] text-[#F9EFEC]">
                mobile app development
              </span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Up} />
              <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2] whitespace-nowrap">
                book a call
              </span>
            </div>
          </div>
          <div>
            <p className="text-[#b3b3b2] text-[18px]">
              With our Mobile App Development service, we harness the power of
              mobile technology to create cutting-edge applications that engage
              your customers on-the-go.
            </p>
          </div>
          <div className="flex justify-end">
            <h2 className="uppercase font-medium text-[30px]">
              starts from $2,500
            </h2>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[80px] flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5 cursor-pointer">
              <img src={WebDev} />
              <span className="uppercase font-medium text-[30px] text-[#F9EFEC]">
                web development
              </span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Up} />
              <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2] whitespace-nowrap">
                book a call
              </span>
            </div>
          </div>
          <div>
            <p className="text-[#b3b3b2] text-[18px]">
              Our Web Development service is focused on turning your website
              into a powerful digital asset. We utilize the latest technologies
              and industry best practices to build websites.
            </p>
          </div>
          <div className="flex justify-end">
            <h2 className="uppercase font-medium text-[30px]">
              starts from $1,800
            </h2>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-2xl p-[80px] flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <img src={DigitalMarketing} />
              <span className="uppercase font-medium text-[30px] text-[#F9EFEC]">
                digital marketing
              </span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Up} />
              <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2] whitespace-nowrap">
                book a call
              </span>
            </div>
          </div>
          <div>
            <p className="text-[#b3b3b2] text-[18px]">
              In the digital age, marketing is a critical aspect of your
              business's success. Our Digital Marketing service employs
              data-driven strategies to enhance your brand's visibility
            </p>
          </div>
          <div className="flex justify-end">
            <h2 className="uppercase font-medium text-[30px]">
              starts from $1,200
            </h2>
          </div>
        </div>
      </div>
    </Container>
  );
};
