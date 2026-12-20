import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Percent } from "lucide-react";
import WrapperContainerComponet from "../WrapperContainer/WrapperContainerComponet";

const Banner = ({ banner }) => {
  const {
    BannerImage,
    badge,
    title,
    highlightedTitle,
    description,
    primaryButton: { text: primaryText, path: primaryPath },
    secondaryButton: { text: secondaryText, path: secondaryPath },
    offer,
  } = banner;

  // only gradient colors changed (dark navy -> light lavender)
  const containerStyle = {
    backgroundImage: `linear-gradient(90deg, rgba(248, 247, 255, 1) 0%, rgba(242, 240, 255, 0.92) 40%, rgba(242, 240, 255, 0) 55%), url("${BannerImage}")`,
    backgroundSize: "cover",
    backgroundPosition: "center right",
    backgroundRepeat: "no-repeat",
    height : 'calc(90vh - 50px)'
  };

  return (
    <section
      className="relative flex min-h-[480px] items-center overflow-hidden bg-lavender sm:min-h-[540px]"
      style={containerStyle}
    >
      <WrapperContainerComponet>
        <div className="relative flex min-h-[480px] items-center py-12 sm:min-h-[540px]">
          <div className="max-w-xl text-navy">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-soft-purple px-4 py-1.5 text-xs font-semibold text-brand sm:text-sm">
              <Sparkles size={16} className="text-brand" />
              {badge}
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {title}
              <span className="mt-1 block text-brand">{highlightedTitle}</span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary sm:text-base">
              {description}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={primaryPath}
                className="group inline-flex items-center gap-3 rounded-xl bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark"
              >
                {primaryText}
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to={secondaryPath}
                className="inline-flex items-center gap-2 rounded-xl border border-brand/30 bg-white px-7 py-3.5 font-semibold text-brand transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-white"
              >
                {secondaryText}
              </Link>
            </div>

            {/* Offer (right side floating text like design) */}
            {offer && (
              <div className="relative z-10 mt-10 inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-navy px-5 py-4 shadow-xl shadow-navy/30 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 xl:right-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                  <Percent size={25} />
                </div>

                <div>
                  <p className="text-xs font-medium text-white/70">
                    {offer.text}
                  </p>

                  <p className="text-2xl font-extrabold text-brand-light">
                    {offer.discount}
                    <span className="ml-1 text-sm font-semibold text-white">
                      {offer.label}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </WrapperContainerComponet>
    </section>
  );
};

export default Banner;
