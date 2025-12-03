import RightArrow from "../assets/RightArrow.svg";

interface TestimonialProps {
    photo: string;
    heading: string;
    description: string;
    fullName: string;
    position: string;
}

export const Testimonial = ({ photo, heading, description, fullName, position }: TestimonialProps) => {
  return (
    <div className="bg-[#1a1a1a] rounded-[16px] h-full flex flex-col">
      <div className="p-[40px] flex flex-col gap-[24px] flex-grow">
        <h2 className="text-[24px] font-medium text-[#f9efec] uppercase">
          {heading}
        </h2>
        <p className="text-[18px] text-[#b3b3b2]">
          {description}
        </p>
      </div>
      <div className="py-[30px] px-[40px] bg-[#1f1f1f] rounded-b-[16px] flex justify-between items-center h-[120px]">
        <div className="flex gap-[15px]">
          <div>
            <img src={photo} />
          </div>
          <div className="flex flex-col gap-[2px]">
            <span className="font-medium text-[20px] text-[#f3dfd8]">
              {fullName}
            </span>
            <span className="text-[18px] text-[#81807e]">{position}</span>
          </div>
        </div>
        <div className="cursor-pointer">
          <img src={RightArrow} />
        </div>
      </div>
    </div>
  );
};
