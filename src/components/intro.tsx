type IntroProps = {
    zIndex?: number;
}

export default function Intro({ zIndex = 20 }: IntroProps) {

    return (

        <>
            <section
                id="hero-intro"
                className="fixed inset-0 w-full md:h-dvh bg-[#151A3B]"
                style={{ zIndex }}
            >
                <div id="hero-intro-entrance" className="w-full h-full bg-[#151A3B] absolute z-50 top-0 left-0"></div>

                <div className="flex justify-center items-center w-full h-full">
                    <div className="">
                        <p className="text-4xl md:text-7xl font-bold text-center mt-12 text-white">Bienvenido a la <br /> Experiencia Rizes</p>
                        <p className="text-white text-2xl md:text-3xl text-center mt-4">Eventos con Pasión.</p>
                    </div>
                </div>

                <div id="hero-intro-exit" className="w-full h-full bg-[#151A3B] absolute z-50 top-0 left-0"></div>
            </section>
        </>

    )
}