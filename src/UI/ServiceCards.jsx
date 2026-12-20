
import { trustBarData } from "../Data/Static";

const ServicesCard = () => {
  return (
    <section className="w-full  py-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustBarData.map(({ id, icon: ICON, title, subtitle }) => (
          <div
            key={id}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_8px_25px_rgba(101,69,237,0.08)]"
          >
            {/* Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
              <ICON size={25} strokeWidth={1.8} />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-sm font-bold text-text-primary transition-colors duration-300 group-hover:text-brand">
                {title}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                {subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesCard;
