import { CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"


export const OrderConformation = ({ deliveryDetails }) => {
    return (
        <>
            <div className="container mx-auto md:px-8 pt-12">
                <div className="p-12 flex flex-col justify-center items-center bg-gray-800 rounded-3xl shadow-2xl max-w-2xl mx-auto text-center mt-12 border border-green-700 text-white">
                    <CheckCircle className="h-24 w-24 text-green-400 mx-auto mb-6 drop-shadow-lg" />
                    <h2 className="text-4xl font-extrabold text-white mb-4">Order Confirmed !</h2>
                    <p className="text-lg text-gray-400 mb-6">Your transaction is complete. A conformation email has been sent to your account.</p>
                    <div className="p-6 bg-green-900/30 border border-green-700 rounded-xl font-mono text-left inline-block text-green-300 text-sm">
                        <p className="font-semibold text-lg mb-1">
                            {deliveryDetails?.name}
                        </p>
                        <p>{deliveryDetails?.address}</p>
                        <p>{deliveryDetails?.city},{deliveryDetails?.zip}</p>
                    </div>
                    <Link to={'/'} className=" w-fit mt-10 px-6 py-3 bg-orange-600 text-white font-extrabold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-orange-600/500 uppercase">
                        Continue Shoping
                    </Link>
                </div>
            </div>
        </>
    )
}