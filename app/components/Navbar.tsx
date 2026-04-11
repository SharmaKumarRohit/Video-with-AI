"use client";

import Link from "next/link";
import { House, User } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

function Navbar() {
  const router = useRouter();
  const { status, data } = useSession();
  console.log(data?.user.email?.split("@")[0]);
  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="bg-neutral-900 h-16 fixed inset-x-0 z-50">
      <div className="h-full flex justify-between items-center px-4 md:px-10 lg:px-24">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-wide"
        >
          <House />
          Video with AI
        </Link>
        <div className="group hover:bg-neutral-700 transition size-8 rounded-full flex items-center justify-center relative">
          <User className="size-5" />

          <ul className="hidden group-hover:block transition absolute -bottom-20 -right-1/2 bg-neutral-800 w-40 rounded-lg overflow-hidden">
            <li className="px-4 py-2 border-b border-neutral-600 transition">
              {status === "authenticated" ? (
                <span>{data?.user.email?.split("@")[0]}</span>
              ) : (
                "Options"
              )}
            </li>
            {status === "authenticated" && (
              <li>
                <Link
                  href="/upload"
                  className="block px-4 py-2 hover:bg-neutral-700 transition"
                >
                  Upload Video
                </Link>
              </li>
            )}
            {status === "authenticated" && (
              <li
                className="px-4 py-2 text-rose-500 hover:bg-neutral-700 transition"
                onClick={handleSignOut}
              >
                Sign Out
              </li>
            )}
            {status === "unauthenticated" && (
              <li>
                <Link
                  href="/login"
                  className="block px-4 py-2 hover:bg-neutral-700 transition"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
