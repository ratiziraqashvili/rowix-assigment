interface ButtonProps {
  type: "primary" | "secondary";
  text: string;
  py: number;
  px: number;
}

export const Button = ({ type, text, py, px }: ButtonProps) => {
  return (
      <button
        className={`rounded-2xl font-[Roboto_Mono] uppercase bg-[#0f0f0f] font-medium py-[${py}px] text-[18px] px-[${px}px] transition hover:opacity-80 hover:text-[#e7beb1] cursor-pointer  ${
          type === "primary" ? "bg-[#0f0f0f]" : ""
        }
        ${type === "secondary" ? "bg-[#CE7D63] text-[#0f0f0f]" : ""}`}
      >
        {text}
      </button>
  );
};
