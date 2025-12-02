import Up from "./assets/Up.svg";

export const WorksPage = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="p-[50px] flex items-center justify-between bg-[#1A1A1A] rounded-2xl">
        <h1 className="uppercase font-semibold text-[48px]">our works</h1>
        <div className="flex items-center gap-2 cursor-pointer ">
          <img src={Up} />
          <span className="uppercase font-medium text-[#b3b3b2] text-[20px]">all works</span>
        </div>
      </div>
    </div>
  );
};
