import type { Metadata } from "next";
import UnlockForm from "./UnlockForm";

export const metadata: Metadata = {
  title: "Jensen Affairs — Private preview",
  robots: { index: false, follow: false },
};

export default function UnlockPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FAF6E9] text-[#0D0D0D]">
      <div className="bg-[#0D0D0D] px-4 py-2 text-center font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFE600]">
        ★ A TGlobal × JIJI BAI collaboration · Parody ★
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <span className="block w-fit border-2 border-[#0D0D0D] bg-[#FFE600] px-3 py-1 font-stamp text-2xl uppercase">
            Jensen Affairs
          </span>
          <p className="mt-6 block w-fit bg-[#0D0D0D] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white">
            Private preview · Invite only
          </p>
          <h1 className="mt-4 font-stamp text-5xl uppercase leading-none sm:text-6xl">
            <span className="block">This affair is</span>
            <span className="mt-2 block w-fit bg-[#FFE600] px-2 py-1">private.</span>
          </h1>
          <p className="mt-4 text-[#3D3B35]">
            The site is not public yet. Enter the password you were given to come in.
          </p>
          <UnlockForm />
        </div>
      </div>
    </main>
  );
}
