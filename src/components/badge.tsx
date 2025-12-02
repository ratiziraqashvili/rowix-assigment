interface BadgeProps {
  dot: boolean;
  mutedText?: string;
  textForDot?: string;
  textWithoutDot?: string;
}

export const Badge = ({
  dot,
  mutedText,
  textForDot,
  textWithoutDot,
}: BadgeProps) => {
  return (
    <div className="py-[10px] px-[16px] bg-[#1f1f1f] rounded-[45px] w-fit">
      {dot ? (
        <>
          <span className="text-[#b3b3b2] text-[18px]">
            {mutedText} <span className="text-[#CE7D63]"> •  </span>
          </span>
          <span className="text-[#e6e6e6] text-[16px] font-medium">
            {textForDot}
          </span>
        </>
      ) : (
        <span className="text-[16px] text-[#e6e6e6] whitespace-nowrap">{textWithoutDot}</span>
      )}
    </div>
  );
};
