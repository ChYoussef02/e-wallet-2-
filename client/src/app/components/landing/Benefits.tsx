import Image from "next/image";
import fastSecureIcon from "@/app/assets/secure.png";
import supportIcon from "@/app/assets/customer-support 1.png";
import promoIcon from "@/app/assets/discount.png";
import financeIcon from "@/app/assets/pie-chart.png";
import mobileImage from "@/app/assets/images-wrapper.png"; // The phone + circle image

const Benefits = () => {
  return (
    <section className="w-full py-16 px-6 md:px-20">
      {/* Top Section */}
      <div className="text-center mb-12">
        <p className="text-orange-500 font-semibold">⭐ Awesome Benefit From Us</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-black" >
          Simple, Swift, and Secure, <br /> Why You Should Choose Us
        </h2>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        {/* Feature 1 */}
        <div className="flex flex-col items-center">
          <Image src={fastSecureIcon} alt="Fast and Secure" width={50} height={50} />
          <h3 className="font-bold text-lg mt-3 text-black">Fast and Secure Transactions</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Enjoy seamless and instant payments with top-tier security.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center">
          <Image src={supportIcon} alt="Support" width={50} height={50} />
          <h3 className="font-bold text-lg mt-3 text-black">24/7 Customer Support</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Our team is ready to assist you anytime, anywhere.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center">
          <Image src={promoIcon} alt="Exclusive Promos" width={50} height={50} />
          <h3 className="font-bold text-lg mt-3 text-black">Exclusive Promos and Discounts</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Get special rewards, discounts, cashback, and bonus deals.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="flex flex-col items-center" id="download">
          <Image src={financeIcon} alt="Financial Management" width={50} height={50} />
          <h3 className="font-bold text-lg mt-3 text-black">Easy Financial Management</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Track, analyze, and optimize your financial activities with ease.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mt-16" >
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-orange-500 font-semibold">⭐ Anywhere, Anytime with E-wallet</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-black">
            All Transactions Easily on Your Mobile
          </h2>
          <p className="text-gray-600 mt-4 text-black">
            Pay for anything in an easy-to-use way. Effortlessly handle transactions with just a tap.
          </p>
          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            Download App
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
          <Image src={mobileImage} alt="Mobile Feature" width={400} height={400} />
        </div>
      </div>
    </section>
  );
};

export default Benefits;
