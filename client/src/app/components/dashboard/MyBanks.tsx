import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import subtract from "@/app/assets/Subtract.png"
import adnLogo from "@/app/assets/adn logo.png"

export default function MyBanks({ fullName }: { fullName: string }) {
  return (
    <div className="w-80 p-6 border-l bg-white">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-medium">Debit Card</h2>
        <Link href="">
        <Button variant="outline" className="bg-red-600 hover:bg-red-800 text-white" size="sm">
          Withdraw Money
        </Button>
        </Link>
      </div>
      <div className="space-y-4">
        {/* Bank Card Design */}
        <div
          className="relative w-full h-48 rounded-xl p-4 text-white shadow-lg overflow-hidden"
          style={{
            backgroundImage: "url('/cardpng.png')", // Replace with actual image path
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}>
          <div className="absolute top-4 left-4 text-lg font-bold">ADN</div>

          <div className="absolute top-4 right-4">
            <Image
              src={adnLogo}
              alt="ADN Logo"
              width={50}
              height={25}
            />
          </div>
          <div className="absolute top-12 left-4">
            <Image
              src={subtract}
              alt="Subattract"
              width={40}
              height={20}
            />
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="text-sm mb-1">{fullName}</div>
            <div className="font-mono text-lg tracking-widest">1234 1234 1234 1234</div>
            <div className="text-sm mt-1 flex justify-between">
              <span>06/24</span>
              <span className="text-gray-300">VISA</span>
            </div>
          </div>
        </div>
      </div>
      </div>
  );
}
