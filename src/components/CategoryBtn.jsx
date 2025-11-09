export default function CategoryBtn({ icon: Icon, title }) {
    return (
        <div className="flex flex-col justify-center items-start text-left gap-3 border-2 border-[#e3e9ef] rounded-lg px-7 py-5 hover:shadow-md hover:scale-105 transition-transform duration-200 h-full hover:cursor-pointer">
            <div className="flex items-center gap-3">
                <Icon size={28} className="text-[#3199a9]" />
                <h3 className="font-medium text-slate-700">{title}</h3>
            </div>
        </div>
    );
}
