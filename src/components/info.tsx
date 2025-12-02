import Up from "../assets/Up.svg";

export const Info = () => {
  return (
    <div className="mt-4 w-full rounded-2xl flex justify-between p-[20px] border border-[#1f1f1f] overflow-scroll lg:overflow-hidden">
      <div className="bg-[#1a1a1a] flex flex-col py-[30px] px-[30px] rounded-2xl items-center">
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          clients
        </span>
        <span className="text-[#da9e8b] font-semibold uppercase text-[60px]">
          200+
        </span>
      </div>
      <div className="bg-[#1a1a1a] flex flex-col py-[30px] px-[30px] rounded-2xl items-center">
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          projects
        </span>
        <span className="text-[#da9e8b] font-semibold uppercase text-[60px]">
          280+
        </span>
      </div>
      <div className="bg-[#1a1a1a] flex flex-col py-[30px] px-[30px] rounded-2xl items-center">
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          happy clients
        </span>
        <span className="text-[#da9e8b] font-semibold uppercase text-[60px]">
          100%
        </span>
      </div>
      <div className="bg-[#1a1a1a] flex flex-col py-[30px] px-[30px] rounded-2xl items-center">
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          follower
        </span>
        <span className="text-[#da9e8b] font-semibold uppercase text-[60px]">
          420k
        </span>
      </div>
      <div className="bg-[#1a1a1a] flex flex-col py-[30px] px-[30px] rounded-2xl items-center">
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          years of experience
        </span>
        <span className="text-[#da9e8b] font-semibold uppercase text-[60px]">
          10+
        </span>
      </div>
      <div className="bg-[#1a1a1a] flex py-[30px] px-[30px] rounded-2xl items-center gap-4">
        <img src={Up} />
        <span className="font-[Roboto_Mono] uppercase text-[18px] font-medium text-[#b3b3b2]">
          KNOW MORE
        </span>
      </div>
    </div>
  );
};
