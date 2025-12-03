import Up from "../assets/Up.svg"

interface AppCardProps {
    appPhoto: string;
    appName: string;
    description: string;
}

export const AppCard = ({ appPhoto, appName, description }: AppCardProps) => {
  return (
    <div className="bg-[#1a1a1a] p-[40px] rounded-[14px] flex flex-col gap-[80px]">
      <div className="flex justify-between">
        <img src={appPhoto} />
        <img src={Up} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <h2 className="font-medium text-[30px] uppercase text-[#f9efec]">
          {appName}
        </h2>
        <span className="text-[18px] text-[#b3b3b2]">
          {description}
        </span>
      </div>
    </div>
  );
};
