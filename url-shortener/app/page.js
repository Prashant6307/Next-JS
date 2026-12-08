import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-2xl font-bold">The best URL shortener.</p>
          <p>We are the most straight forward URL shortener in the market.</p>
          <div className='flex gap-4'>
            <Link href="/shorten"><button className='bg-purple-500 rounded-md font-bold shadow-lg py-1 px-3 text-white'>Try Now</button></Link>
            <Link href="/github"><button className='bg-purple-500 rounded-md font-bold shadow-lg py-1 px-3 text-white'>Github</button></Link>
          </div>
        </div>
        <div className=" relative">
          <Image className="mix-blend-darken" src={"/vector.jpg"} alt="" fill={true} sizes="100vw" />
        </div>
      </section>
    </main>
  );
}



