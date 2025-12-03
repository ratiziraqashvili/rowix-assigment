import Up from "./assets/Up.svg";
import { Form } from "./components/form";
import { QuestionContainer } from "./components/question-container";

export const QuestionsAndForm = () => {
  return (
    <section id="contact us" className="flex flex-col gap-[20px] w-full">
      <div className="flex justify-between bg-[#1a1a1a] p-[50px] rounded-[16px]">
        <h1 className="text-[48px] uppercase font-semibold text-[#f9efec]">
          Frequently Asked Questions
        </h1>
        <div className="flex items-center gap-[10px] cursor-pointer">
          <img src={Up} />
          <span className="font-[Roboto_Mono] font-medium uppercase text-[20px] text-[#b3b3b2]">
            view all
          </span>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-[20px]">
        <QuestionContainer />
        <Form />
      </div>
    </section>
  );
};
