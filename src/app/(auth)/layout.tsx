import Logo from "@/components/logo";
import { BackgroundBeams } from "@/components/background-beams";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <BackgroundBeams />
      <div className="absolute top-8">
        <Link href="/">
           <Logo />
        </Link>
      </div>
      <div className="z-10 w-full max-w-md px-4">
        {children}
      </div>
    </div>
  );
}
