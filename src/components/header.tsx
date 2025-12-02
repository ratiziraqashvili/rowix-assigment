interface HeaderProps {
    heading: string;
}

export const Header = ({ heading }: HeaderProps) => {
    return (
         <div className="py-[50px] pr-[300px] pl-[50px] bg-[#1A1A1A] rounded-2xl">
        <h1 className="font-semibold text-[48px] uppercase text-[#f9efec] 2xl:whitespace-nowrap">
          {heading}
        </h1>
      </div>
    )
}