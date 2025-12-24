import feature1Icon from "@/app/assets/grid.png";
import feature2Icon from "@/app/assets/star.png";
import feature3Icon from "@/app/assets/layers.png";
import Image from "next/image";

const features = [
  {
    id: 1,
    icon: feature1Icon,
    title: "Fast Transactions",
    description: "Process transactions quickly and securely.",
  },
  {
    id: 2,
    icon: feature2Icon,
    title: "24/7 Support",
    description: "Get support anytime, anywhere.",
  },
  {
    id: 3,
    icon: feature3Icon,
    title: "Exclusive Discounts",
    description: "Enjoy exclusive promotions and offers.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-20 bg-white" id="features">
      {/* Background div */}


      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-black">
          {features.map((feature) => (
            <div key={feature.id} className="p-6 shadow-lg rounded-xl bg-white">
              {/* Icon Image */}
              <div className="flex justify-center mb-4">
                <Image src={feature.icon} alt={feature.title} width={50} height={50} />
              </div>
              {/* Title */}
              <h3 className="text-xl font-bold">{feature.title}</h3>
              {/* Description */}
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
