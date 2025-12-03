import Plus from "../assets/Plus.svg";
import Minus from "../assets/Minus.svg";

interface SingleQuestionProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export const SingleQuestion = ({ question, answer, isOpen, onToggle }: SingleQuestionProps) => {
  return (
    <div className="py-[40px] px-[60px] bg-[#1a1a1a] rounded-[16px] ">
      <div className="flex items-center justify-between gap-[50px]">
        <h3 className="text-[#f9efec] text-[22px] font-medium">{question}</h3>
        <img
          onClick={onToggle}
          className="cursor-pointer"
          src={isOpen ? Minus : Plus}
        />
      </div>

      {isOpen && (
        <div className="mt-[30px] border-t border-[#262626] max-w-[650px] pt-[30px]">
          <p className="text-[#b3b3b2] text-[18px]">{answer}</p>
        </div>
      )}
    </div>
  );
};
