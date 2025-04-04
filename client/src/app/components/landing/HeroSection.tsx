import Image from "next/image";
import appui from "@/app/assets/mobile.png"
import playstore from "@/app/assets/playstore.png"
import appstore from "@/app/assets/appstore.png"


const HeroSection = () => {

  return (
    <section className="relative bg-gradient-to-br from-purple-900 to-purple-600 text-white py-20"
     style={{
        backgroundImage: "url('/Frame.png')", // Replace with your actual image path
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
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



   </section>

  );
};

export default HeroSection;
