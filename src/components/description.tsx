type DescriptionProps = {
    zIndex?: number;
}

export default function Description({ zIndex = 20 }: DescriptionProps) {

    return (

        <>
            <section
                id="hero-description"
                className="fixed inset-0 w-full md:h-dvh bg-[#151A3B]"
                style={{ zIndex }}
            >
                <div id={`hero-description-entrance`} className="w-full h-full bg-[#151A3B] absolute z-50 top-0 left-0"></div>

                <div className="flex justify-center items-center w-full h-full">
                    <div className="translate-y-[-20px]">
                        <p className="text-3xl md:text-6xl font-bold text-center text-white">
                            Cumplimos 30 años <br /> creando  emociones <br /> que dejan huella.
                        </p>
                    </div>
                </div>

            </section>
        </>
    )
}
