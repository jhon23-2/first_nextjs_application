import { auth, signIn, signOut } from "@/auth";
import { Session } from "next-auth";
import Image from "next/image";
import Link from "next/link";

export const Navbar = async () => {
  const sesion: Session | null = await auth();

  return (
    <header className="px-5 py-3 bg-white shadow-sm font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href={"/"} className="text-lg font-bold">
          <Image
            src="/logo.jpeg"
            alt="Logo"
            width={70}
            height={30}
            className="object-contain rounded-2xl"
          />
        </Link>

        <div className="flex gap-4 items-center text-black">
          {sesion && sesion.user ? (
            <>
              <Link href="/startup/create">
                <span className="max-sm:hidden">Create</span>
              </Link>

              <form
                className="cursor-pointer"
                action={async () => {
                  "use server"; // this is required to use server actions

                  await signOut({ redirectTo: "/" });
                }}
              >
                <button type="submit">
                  <span className="max-sm:hidden">Logout</span>
                </button>
              </form>

              <Link href={`/user/${sesion.user.id}`}>
                <span className="max-sm:hidden">{sesion.user.name}</span>
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                "use server"; // this is required to use server actions

                await signIn("github");
              }}
            >
              <button type="submit">Login</button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
