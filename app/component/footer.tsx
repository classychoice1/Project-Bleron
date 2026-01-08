import Link from "next/link"
const year = new Date()
export default function footer (){
    return (
        <footer className="bg-gray-900 text-white mt-9 py-7 px-7">
            <div className=" w-[1250] h-[350] bg-black text-white "> 
                <div className=" flex items-center justify-around "> 
            <div className="mt-[30]" > 
               <h3 className="font-bold text-lg mb-4 hover:opacity-90 hover:text-green-900 cursor-pointer">science</h3>
               <ul className="space-y-2 text-gray-400"> 
                <li> <Link href="/category/chemistry" className="hover:opacity-90 hover:text-gray-900 cursor-pointer"> Chemistry</Link></li>
                <li> <Link href="/category/physis"> </Link>physics</li>
                <li> <Link href="/category/Geography"></Link>Geography</li>
               </ul>
            </div>

            <div> 
                <h3 className="font-bold text-lg mb-4 hover:opacity-90 hover:text-red-900 cursor-pointer">Mindset</h3>
                <ul className="space-y-2 text-gray-400">
                    <li>Deep thinking</li>
                    <li>Spiritual cleansing</li>
                    <li>meditation</li>
                </ul>
            </div>

            <div> 
                <h3 className=" font-bold text-lg mb-4 hover:opacity-90 hover:text-blue-900 cursor-pointer">continents </h3>
                <ul className="space-y-2 text-gray-400">
                    <li>Africa</li>
                    <li>Austrilia</li>
                    <li>Atartica</li>
                </ul>

            </div>
            
            <div> 
                <h3 className="font-bold text-lg mb-4 hover:opacity-90 hover:text-pink-900 cursor-pointer">contact us</h3>
                <ul className=" space-y-2 text-gray-400">
                    <li>facebook</li>
                    <li>instagram</li>
                    <li>whatsapp</li>
                </ul>
            </div>
            
        </div>
        <div className=" border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"> 
                <p>@{year.getFullYear()} BleronTechNews. All rights reserved </p>
            </div>
            </div>
        </footer>
    )
}