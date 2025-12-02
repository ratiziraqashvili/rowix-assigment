interface ContainerProps {
    children: React.ReactNode;
}

export const Container = ({ children }: ContainerProps) => {
    return (
        <div className="rounded-2xl border border-[#1f1f1f] flex flex-col gap-4 p-4 mb-22">
            {children}
        </div>
    )
}