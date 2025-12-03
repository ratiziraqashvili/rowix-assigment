export const Form = () => {
    return (
        <form className="rounded-[14px] p-[60px] flex gap-[50px] flex-col bg-[#1a1a1a] w-[746px]">
            <div className="pb-[60px] border-b border-[#262626]">
                <h2 className="font-medium text-[24px] uppercase text-[#f9efec]">ask your question</h2>
            </div>
            <div className="flex flex-col gap-[10px]">
                <label className="font-medium text-[18px] uppercase text-[#f9efec]">name</label>
                <input className="w-[626px] rounded-[10px] p-[24px] bg-[#0f0f0f] placeholder-[#676665] placeholder:text-[18px]" placeholder="Enter your name" />
            </div>
            <div className="flex flex-col gap-[10px]">
                <label className="font-medium text-[18px] uppercase text-[#f9efec]">email</label>
                <input className="w-[626px] rounded-[10px] p-[24px] bg-[#0f0f0f] placeholder-[#676665] placeholder:text-[18px]" placeholder="Enter your email" />
            </div>
            <div className="flex flex-col gap-[10px]">
                <label className="font-medium text-[18px] uppercase text-[#f9efec]">your question</label>
                <textarea className="w-[626px] rounded-[10px] p-[24px] bg-[#0f0f0f] placeholder-[#676665] placeholder:text-[18px] h-[172px]" placeholder="Enter Your Question Here ...." />
            </div>
            <div>
                <button className="w-full rounded-[12px] bg-[#ce7d63] py-[18px] px-[24px] uppercase font-medium text-[18px] text-[#0f0f0f] hover:opacity-80 cursor-pointer">
                    send your message
                </button>
            </div>
        </form>
    )
}