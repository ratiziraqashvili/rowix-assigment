export const FooterCard = () => {
  return (
    <div className="mt-20 bg-[#ce7d63] p-[80px] rounded-[20px] flex justify-between items-end gap-[250px]">
      <div className="flex flex-col gap-[4px]">
        <h1 className="uppercase text-[#0f0f0f] text-[58px] font-medium">
          Ready to Transform Your Digital Presence?
        </h1>
        <span className="text-[#262626] text-[18px]">
          Take the first step towards digital success with NexGen by your side.
          Our team of experts is eager to craft tailored solutions that drive
          growth for your business.
        </span>
      </div>
      <div>
        <button className="py-[18px] px-[34px] bg-[#0f0f0f] cursor-pointer rounded-[12px] whitespace-nowrap uppercase font-medium text-[18px] text-[#f3dfd8]">
          get in touch
        </button>
      </div>
    </div>
  );
};
