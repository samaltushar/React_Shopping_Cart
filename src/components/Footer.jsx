import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="bg-gray-950 text-gray-500 text-center p-6 border-t border-gray-800 mt-8">
            <p className="text-sm">
                © {new Date().getFullYear()}{" "}
                <Link to="/" onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    })
                } className="text-white hover:text-orange-500">
                    My Store
                </Link>
                . All Rights Reserved.
            </p>
        </footer>
    );
};