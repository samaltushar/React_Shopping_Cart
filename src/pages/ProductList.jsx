import { CategoryFilter } from "../components/CategoryFilter"
import { SearchFilter } from "../components/SearchFilter"
import { useCart } from "../context/CartContext"
import { ProductCard } from "../components/ProductCard"
import { useState } from "react"
export const ProductList = () => {
    const {products} = useCart();
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedCategory, setSelectedcategory] = useState("All")

    const filterProducts = products.filter((product)=>{
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    })
    return (
        <>
            <div className="container mx-auto px-4 md:px-8 pt-8">
                <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <CategoryFilter selectedCategory={selectedCategory} setSelectedcategory={setSelectedcategory} />

                <h2 className="text-2xl mb-5 font-extrabold mx-auto px-4 md:px-4 pt-4">Featured Gear ({products.length} Items)</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">
                    {
                        filterProducts.map((product, index)=>{
                            return <ProductCard product={product} key = {index}/>
                        })
                    }
                </div>
            </div>

        </>
    )
}