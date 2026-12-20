
import { collectionData } from "../Data/Static";
import { ArrowUpRight } from "lucide-react";

const CollectionCardsHome = () => {
  return (
    <section className="w-full py-8">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {collectionData.map(
          ({ id, badge, title, subtitle, buttonText, image, link }) => (
            <div
              key={id}
              className="group relative flex min-h-[230px] items-center overflow-hidden rounded-2xl bg-[#F8F0E5] bg-cover bg-center px-6 py-8 sm:min-h-[280px] sm:px-9"
              style={{
                backgroundImage: `url(${image})`,
              }}
            >
              {/* Content */}
              <div className="relative z-10 max-w-[55%]">
                {/* Badge */}
                <span className="inline-flex rounded-full bg-[#F5DDA5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#171D42]">
                  {badge}
                </span>

                {/* Heading */}
                <h3 className="mt-3 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#171D42] sm:text-3xl">
                  {title}
                </h3>

                {/* Subtitle */}
                <p className="mt-2 text-xs leading-relaxed text-[#475069] sm:text-sm">
                  {subtitle}
                </p>

                {/* Button */}
                <a
                  href={link}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#171D42] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-brand hover:shadow-lg"
                >
                  {buttonText}

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default CollectionCardsHome;
