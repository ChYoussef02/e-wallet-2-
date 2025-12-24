import Image from "next/image";
import appui from "@/app/assets/mobile.png";
import playstore from "@/app/assets/playstore.png";
import appstore from "@/app/assets/appstore.png";

const HeroSection = () => {
  return (
    <section
      className="relative bg-gradient-to-br from-purple-900 to-purple-600 text-white pt-20 pb-32 overflow-hidden"
      style={{
        backgroundImage: "url('/Frame.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }} id="home"
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center px-6 lg:px-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
            Managing Your Personal Finances Made Easier
          </h1>
          <p className="mt-4 text-lg">
            Enjoy your financial experience with E-Wallet. We simplify how you pay,
            receive money, and manage your finances.
          </p>
          <div className="mt-6 flex justify-center lg:justify-start space-x-4">
            <Image src={playstore} alt="Google Play" width={150} height={50} />
            <Image src={appstore} alt="App Store" width={150} height={50} />
          </div>
        </div>

        <div className="flex w-[600px] p-[10.345px] pt-20 pl-[80px] flex-col justify-end items-center">
          <Image src={appui} alt="App UI" width={500} height={400} />
        </div>
      </div>

      {/* Curved SVG at the bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,224L60,224C120,224,240,224,360,197.3C480,171,600,117,720,101.3C840,85,960,107,1080,106.7C1200,107,1320,85,1380,74.7L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};

export default HeroSection;
