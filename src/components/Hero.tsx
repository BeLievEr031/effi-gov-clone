import Button from './Button'

function Hero() {
    return (
        <section className="relative top-0 left-0 w-full min-h-screen pt-48 md:px-0 px-4">
            <div className="relative z-10">
                <h1 className=" text-center text-4xl md:text-7xl font-manrope font-bold
        ">
                    <p className="bg-linear-to-l from-slate-600 via-slate-300 to-white text-transparent bg-clip-text py-5">
                        AI Voice Agent for
                    </p>
                    <p className="bg-linear-to-l from-slate-600 via-slate-300 to-white text-transparent bg-clip-text mt">
                        City Services
                    </p>
                </h1>
                <div className="text-center mt-8 md:mt-2">
                    <p className="md:w-1/2 mx-auto text-white font-semibold text-lg md:text-xl">Real-time phone assistant that routes and triages calls for all city services, escalates urgent calls to human operators, and integrates seamlessly with your CRM. </p>
                    <Button className="mt-10">
                        Book a Demo
                    </Button>
                </div>
            </div>

            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[30%] w-[80%] h-[90%] rounded-full blur-[70px] bg-[#2440d3]/90"></div>
        </section>
    )
}

export default Hero