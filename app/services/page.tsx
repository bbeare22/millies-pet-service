
import ServiceList from '@/components/ServiceList';

export const metadata = { title: 'Services & Pricing' };

export default function ServicesPage() {
  return (
    <section className="py-10 md:py-12 animate-fadeIn">
      <div className="container space-y-6 text-center md:text-left max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Services & Pricing
        </h1>

        {/* Doggy Door Callout */}
        <div
          className={[
            "rounded-2xl border border-[#7B6C57]/30 bg-white p-5",
            "shadow-md hover:shadow-lg hover:-translate-y-[2px]",
            "transition-all duration-300",
          ].join(" ")}
          style={{
            boxShadow:
              "0 6px 18px rgba(123,108,87,0.22), 0 3px 9px rgba(123,108,87,0.16)",
          }}
        >
          <p className="text-gray-700 leading-relaxed text-left">
            <strong>Have a Doggy Door? 🐾</strong>{" "}
            Homes with a doggy door and secure outdoor access
            may qualify for additional days of pet care,
            allowing me the flexibility to work while your pup
            has access to potty breaks.
          </p>
        </div>
      </div>

      <div className="container mt-8">
        <ServiceList />
      </div>
    </section>
  );
}

