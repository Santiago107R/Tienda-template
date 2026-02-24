import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, MoonIcon, Search, ShoppingCart, SunIcon, User } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import useThemeColor from "@/hooks/useThemeColor";
import { useCartStore } from "@/shop/store/shop.store";

interface Props {
    title: string;
}

const CustomHeader = ({ title }: Props) => {

    const { theme, toggleTheme } = useThemeColor()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const cartCount = useCartStore((state) => state.cartCount)


    return (
        <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border rounded-b-2xl shadow-2xs">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Link to={'/'}><h1 className="font-display text-3xl text-gradient">{title}</h1></Link>
                    </div>



                    {/* Search Bar */}
                    <div className="hidden md:flex items-center flex-1 max-w-md lg:max-w-3xl lg:mx-auto mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Buscar productos..."
                                // value={searchQuery}
                                // onChange={(e) => onSearchChange(e.target.value)}
                                className="search-input pl-10 w-full"
                            />
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex ml-auto items-center gap-8 p-2">
                        <Link to="/" className="nav-link font-medium hover:opacity-80">Inicio</Link>
                        <Link to="#" className="nav-link font-medium hover:opacity-80">Productos</Link>
                        <Link to="#" className="nav-link font-medium hover:opacity-80">Contacto</Link>
                        {/* <a href="#" className="nav-link font-medium">Accesorios</a> */}
                    </div>

                    {/* Cart & Mobile Menu */}
                    <div className="flex items-center lg:ml-10 gap-4">
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Button>
                        <Button
                            variant={"ghost"}
                            onClick={toggleTheme}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={theme}
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.5, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                                >
                                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                                </motion.div>
                            </AnimatePresence>
                        </Button>
                        <Button variant="ghost" size="icon" className="relative">
                            <User className="h-5 w-5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="md:hidden pb-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Buscar productos..."
                            // value={searchQuery}
                            // onChange={(e) => onSearchChange(e.target.value)}
                            className="search-input pl-10 w-full"
                        />
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="md:hidden overflow-hidden border-t border-border"
                        >
                            <div className="flex flex-col gap-4 my-2">
                                <Link to="/" className="nav-link font-medium hover:opacity-80">Inicio</Link>
                                <Link to="#" className="nav-link font-medium hover:opacity-80">Productos</Link>
                                <Link to="#" className="nav-link font-medium hover:opacity-80">Contacto</Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    )
}

export default CustomHeader
