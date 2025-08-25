import HeadPhoneImg from "../assets/headphone.png"
import DataImg from "../assets/dataflow.png"
import TowerImg from "../assets/tower.png"
export default function Features() {
    return (
        <section className="mt-10 md:mt-0 px-4 md:px-0">
            <h1 className="text-[30px] md:text-[40px] bg-linear-to-l from-slate-800 via-slate-600 to-white text-transparent bg-clip-text font-semibold text-center">Every Call Answered. Every Constituent Heard.</h1>
            <div className="mt-6 md:mt-10">
                <p className="bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text font-semibold text-center text-[15px] md:text-[20px]">
                    Most cities can't afford a dedicated 311 center.
                </p>
                <p className="bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text font-semibold text-center text-[15px] md:text-[20px]">
                    The ones that can are understaffed and overworked, leading to long hold times.
                </p>
                <p className="bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text font-semibold text-center text-[15px] md:text-[20px]">
                    EffiGov supercharges your services with a 24/7 call center and zero hold times.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 md:px-16 py-20 gap-x-10 gap-y-10">
                <div className="text-center border border-[#1b3b5ab3] flex flex-col items-center justify-center rounded-2xl py-10">
                    <img src={HeadPhoneImg} className="text-center" />
                    <h1 className="mt-8 text-xl md:text-2xl font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        AI-Driven Call Intake
                    </h1>
                    <p className="mt-4 text-[15px] md:text-lg px-8 font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        Automatically transcribe calls and identify call intent. Route calls to appropriate municipal departments.
                    </p>
                </div>
                <div className="text-center border border-[#1b3b5ab3] flex flex-col items-center justify-center rounded-2xl py-10">
                    <img src={DataImg} className="text-center" />
                    <h1 className="mt-8 text-xl md:text-2xl font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        AI-Driven Call Intake
                    </h1>
                    <p className="mt-4 text-[15px] md:text-lg px-8 font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        Automatically transcribe calls and identify call intent. Route calls to appropriate municipal departments.
                    </p>
                </div>
                <div className="text-center border border-[#1b3b5ab3] flex flex-col items-center justify-center rounded-2xl py-10">
                    <img src={TowerImg} className="text-center" />
                    <h1 className="mt-8 text-xl md:text-2xl font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        AI-Driven Call Intake
                    </h1>
                    <p className="mt-4 text-[15px] md:text-lg px-8 font-semibold font-manrope bg-linear-to-l from-slate-600 via-slate-400 to-white text-transparent bg-clip-text">
                        Automatically transcribe calls and identify call intent. Route calls to appropriate municipal departments.
                    </p>
                </div>
            </div>
        </section>
    )
}
