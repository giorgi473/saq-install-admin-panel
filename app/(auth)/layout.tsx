import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0" />
        <header className="bg-white/50 w-full z-50 fixed top-0 py-3">
          <div className=" container mx-auto flex items-center justify-between">
            <div>
              <Image
                src={"/logo/logo.png"}
                alt="logo"
                width={200}
                height={100}
                priority
              />
            </div>
            <div className="flex items-center gap-4">
              <Link href={"/sign-in"}>
                <Button variant={"outline"}>Sign In</Button>
              </Link>
              <Link href={"/sign-up"}>
                <Button variant={"outline"}>Sign Up</Button>
              </Link>
            </div>
          </div>
        </header>
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center antialiased">
          <div
            className="min-h-screen w-screen flex items-center justify-center fixed inset-0"
            style={{
              backgroundImage: `url('/image/patern.webp')`,
              backgroundSize: "cover",
            }}
          >
            <div className="max-w-md mx-auto px-4 w-full">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
