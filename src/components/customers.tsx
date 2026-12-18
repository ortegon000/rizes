import Image, { type StaticImageData } from "next/image";
import Customer1Image from "@images/customers/1.png";
import Customer2Image from "@images/customers/2.png";
import Customer3Image from "@images/customers/3.png";
import Customer4Image from "@images/customers/4.png";
import Customer5Image from "@images/customers/5.png";
import Customer6Image from "@images/customers/6.png";
import Customer7Image from "@images/customers/7.png";
import Customer8Image from "@images/customers/8.png";
import Customer9Image from "@images/customers/9.png";
import Customer10Image from "@images/customers/10.png";
import Customer11Image from "@images/customers/11.png";
import Customer12Image from "@images/customers/12.png";
import Customer13Image from "@images/customers/13.png";
import Customer14Image from "@images/customers/14.png";
import Customer15Image from "@images/customers/15.png";
import Customer16Image from "@images/customers/16.png";
import Customer17Image from "@images/customers/17.png";
import Customer18Image from "@images/customers/18.png";
import Customer19Image from "@images/customers/19.png";
import Customer20Image from "@images/customers/20.png";

const CUSTOMERS: { src: StaticImageData; alt: string }[] = [
  { src: Customer1Image, alt: "Senosiain" },
  { src: Customer2Image, alt: "OQ" },
  { src: Customer3Image, alt: "Herbalife" },
  { src: Customer4Image, alt: "Arcera" },
  { src: Customer5Image, alt: "Novo Nordisk" },
  { src: Customer6Image, alt: "Atomy" },
  { src: Customer7Image, alt: "BASF" },
  { src: Customer8Image, alt: "Lactalis" },
  { src: Customer9Image, alt: "CMCP" },
  { src: Customer10Image, alt: "Zydus" },
  { src: Customer11Image, alt: "Sanulac" },
  { src: Customer12Image, alt: "ifa Celtics" },
  { src: Customer13Image, alt: "M8 Pharmaceuticals" },
  { src: Customer14Image, alt: "Galderma" },
  { src: Customer15Image, alt: "Aspid Pharma" },
  { src: Customer16Image, alt: "Farmasi" },
  { src: Customer17Image, alt: "Confederación Nacional de Pediatría de México" },
  { src: Customer18Image, alt: "EY" },
  { src: Customer19Image, alt: "Facultad de Medicina UNAM" },
  { src: Customer20Image, alt: "AMPI" },
];

export default function Customers() {
  return (
    <section
      id="customers"
      className="fixed inset-0 z-[800] flex h-dvh w-full flex-col items-center justify-center bg-black p-4 opacity-0 md:p-12"
    >
      <div className="w-full">
        <p
          id="customers-title"
          className="mx-auto max-w-screen-md text-center text-xl font-black leading-tight tracking-wide text-white md:text-4xl md:leading-14"
        >
          Ellos ya son testigos de nuestra magia...
        </p>

        <div
          id="customers-icons"
          className="mx-auto mt-6 grid max-w-screen-lg grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-8 md:mt-12 md:gap-x-8 md:gap-y-10"
        >
          {CUSTOMERS.map(({ src, alt }) => (
            <div
              key={alt}
              className="flex h-14 items-center justify-center sm:h-16 md:h-20"
            >
              <Image
                alt={alt}
                src={src}
                width={240}
                height={120}
                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 20vw, 160px"
                className="h-full w-auto max-w-full object-contain [filter:brightness(0)_invert(1)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
