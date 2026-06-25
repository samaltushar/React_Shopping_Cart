import {Search} from 'lucide-react'

export const SearchFilter = ({searchTerm, setSearchTerm}) =>{
    return(
        <>
        <div className="mb-5   my-3 p-5 bg-gray-900 rounded-xl shadow-xl border border-gray-800">
            <div className=" h-10 flex items-center border border-gray-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800">
                <Search className='w-5 h-5 text-gray-400 ml-4'/>
                <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} placeholder='Search high-performance product by name or feature...' aria-label='Search Product' className='w-full p-4 outline-none text-white bg-gray-800 placeholder-gray-500 text-base font-medium' />
            </div>
        </div>
        </>
    )
}