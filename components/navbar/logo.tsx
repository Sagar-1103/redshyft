import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
      <Image src="/logo.png" alt="Logo" width={32} height={32} />
      <span className="text-xl font-bold tracking-tight text-white">
        Redshyft
      </span>
    </Link>
  );
}
