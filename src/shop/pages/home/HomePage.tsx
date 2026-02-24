import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/swiper-bundle.css';

import { Button } from '@/components/ui/button';
import ProductGrid from '../../components/ProductGrid';
import Filters from '@/shop/components/Filters';
import { useCartStore } from '@/shop/store/shop.store';



const products = [
    {
        id: 1,
        name: 'Tele',
        price: 300.000,
        // originalPrice?: number,
        image: 'https://i.blogs.es/04beeb/solo-apps-xiaomi/840_560.jpeg',
        category: 'tecnologia',
    },
    {
        id: 2,
        name: 'iPhone 11',
        price: 100.000,
        // originalPrice?: number,
        image: 'https://http2.mlstatic.com/D_Q_NP_790783-MLA96104398911_102025-O.webp',
        category: 'tecnologia',
    },
    {
        id: 2,
        name: 'iPhone 11',
        price: 100.000,
        // originalPrice?: number,
        image: 'https://http2.mlstatic.com/D_Q_NP_790783-MLA96104398911_102025-O.webp',
        category: 'tecnologia',
    },
    {
        id: 2,
        name: 'iPhone 11',
        price: 100.000,
        // originalPrice?: number,
        image: 'https://http2.mlstatic.com/D_Q_NP_790783-MLA96104398911_102025-O.webp',
        category: 'tecnologia',
    },
]


const HomePage = () => {

    const [searchQuery, setSearchQuery] = useState("");
    // const {onAddToCart, cartCount} = useCart()
    const onAddToCart = useCartStore((state) => state.onAddToCart)

    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedGenders, setSelectedGenders] = useState<string[]>([]);


    return (
        <>
            {/* carrousel */}
            <div className="w-full mb-8 relative">
                <Swiper
                    modules={[Autoplay, EffectFade]}
                    effect="fade"
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                    className="w-full lg:w-7xl h-75 md:h-112.5 rounded-b-xl overflow-hidden" // Alto responsive
                >
                    <SwiperSlide>
                        <img
                            src="https://images.unsplash.com/photo-1606800052052-a08af7148866?..."
                            className="w-full h-full object-cover"
                            alt="Anillos de boda"
                        />


                    </SwiperSlide>
                    <SwiperSlide>
                        <img
                            src="https://cdn.pixabay.com/photo/2018/08/16/19/56/wedding-rings-3611277_1280.jpg"
                            className="w-full h-full object-cover"
                            alt="Joyas"
                        />
                        <div className="absolute bottom-0 left-0 w-full p-6 z-10 bg-linear-to-t from-black/70 to-transparent pointer-events-none rounded-b-xl">
                            <h1 className='text-white text-3xl font-bold ml-4'>
                                Popular
                            </h1>
                        </div>
                    </SwiperSlide>
                </Swiper>


            </div>


            <div className='container mx-auto px-4 py-8'>
                {/* Mobile Filter Toggle */}
                <Button
                    variant="outline"
                    className="lg:hidden flex items-center gap-2"
                    onClick={() => setShowMobileFilters(true)}
                >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filtros
                </Button>

                {/* Contenedor Flex para Filtros y Grid */}
                <div className="flex flex-col lg:flex-row gap-8 mt-6">

                    {/* Desktop Filters */}
                    <div className="hidden lg:block">
                        <Filters
                            selectedSizes={selectedSizes}
                            onSizeChange={setSelectedSizes}
                            priceRange={priceRange}
                            onPriceChange={setPriceRange}
                            selectedGenders={selectedGenders}
                            onGenderChange={setSelectedGenders}
                        />
                    </div>



                    {/* Mobile Filters Overlay */}
                    <AnimatePresence>
                        {showMobileFilters && (
                            <div className="fixed inset-0 z-50 lg:hidden">
                                {/* Backdrop (Fondo oscuro) con fade in/out */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setShowMobileFilters(false)}
                                    className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                                />

                                {/* Sidebar con deslizamiento lateral */}
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }} // Animación fluida
                                    className="absolute left-0 top-0 bottom-0 w-80 bg-background/75 border-r border-border p-6 overflow-y-auto"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="font-display text-2xl">Filtros</h2>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setShowMobileFilters(false)}
                                        >
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <Filters
                                        selectedSizes={selectedSizes}
                                        onSizeChange={setSelectedSizes}
                                        priceRange={priceRange}
                                        onPriceChange={setPriceRange}
                                        selectedGenders={selectedGenders}
                                        onGenderChange={setSelectedGenders}
                                    />
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Grid de Productos */}
                    <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-2 md:gap-4 px-2 flex-1'>
                        <h2 className='text-2xl text-left'>Todos</h2>

                        <ProductGrid products={products} onAddToCart={onAddToCart}/>
                    </div>

                </div>
            </div>
        </>

    );
}

export default HomePage
