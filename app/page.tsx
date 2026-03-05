import Link from "next/link";
import User from "./user/page";
// import Home1 from "./component/Home1";

export default function Home() {
  // console.log("i am in home page")
  return (
   <main className="flex min-h-screen flex-col items-center justify-between p-24">
    <div className="bg-green-300 text-red-600  flex justify-center items-center w-full h-screen">
       <p>this is my first next js app</p>
    </div>
    {/* <Home1 /> */}
    <Link href={'/about'}>about</Link>
     <User/>
    </main>
  );
}
