// For the daywise details
import ImageCard from "./ImageCard";
import { Link } from "react-router-dom";
const weekSchedule = [
    {day: "Earth Orientation"},
    {day: "Landing in India"},
    {day: "Glimpse to the World"},
    {day: "Horror Night"},
    {day: "Community Day"},
    {day: "Chaos Eruption | Xeno ka Panchnama"},
    {des:"we gonna do smth"}
];
function Details() {
    return (<div
    className="flex flex-col items-center justify-center w-full gap-10"
    >
        <div className="flex justify-center w-full rounded-xl overflow-hidden">
            <a target="_blank" rel="noopener noreferrer" className="block w-full max-w-md" href="https://www.instagram.com/p/Dba3U2PDxBr"
            >
                <div className="group relative block w-full max-w-md rounded-2xl overflow-hidden border border-white/10 bg-black transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.4)] hover:border-cyan-400/50 cursor-pointer">
                    <img 
                        src="/1.webp"
                        className="w-full h-auto object-cover transition-all duration-700 ease-out opacity-70 group-hover:opacity-100 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50 transition-opacity duration-500 group-hover:opacity-20 mix-blend-overlay pointer-events-none"></div>
                </div>
            </a>
        </div>
        <div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        >
        {
            weekSchedule.map((item,index) => {
                const isLastItem = (index === 6);
                return (
                    <div 
                    key={item.day}
                    className={`relative z-10 bg-black/60 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1 hover:border-purple-500/50 ${
                        isLastItem ? "md:col-span-3 md:w-2/3 md:mx-auto" : "w-full"
                    }`}
                    >
                    <h2 className="text-2xl md:text-3xl font-bold bg-linear-to-br from-purple-300 via-indigo-500 to-purple-800 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent mb-4">
                        {isLastItem ? "Finale: The Judgement":`Day ${index+1}`}
                    </h2>
                    <Link
                        to={`/day${index+1}`}
                        ><ImageCard src={`/${index+2}.webp`} />
                    </Link>    
                    {!isLastItem && (<h2 className="text-lg md:text-xl font-bold bg-linear-to-br from-purple-300 via-indigo-500 to-purple-800 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent mb-4">
                        {item.day}
                    </h2>)}
                    
                    {/* <p className="text-base md:text-lg font-bold bg-linear-to-br from-purple-200 via-indigo-400 to-purple-700 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent">
                        {item.des}
                    </p> */}
                    
                    </div>
                );
            })
        }

        </div>

    </div>);
};

export default Details;