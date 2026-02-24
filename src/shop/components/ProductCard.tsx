import { ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "../store/shop.store";
import { useState } from "react";

interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    // sizes: string[];
    // gender: string;
}

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    index: number;
}

const ProductCard = ({ product, onAddToCart, index }: ProductCardProps) => {
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    const onSubtractCart = useCartStore((state) => state.onSubtractCart)

    // const isAlreadyAdded = useCartStore((state) =>
    //     state.productsCart.some((p) => p.id === product.id)
    // );
    const isAlreadyAdded = useCartStore((state) => state.isOnCart(product.id));

    return (
        <div
            className="product-card group animate-fade-in cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-secondary rounded-2xl border-2">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {discount && (
                    <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                        -{discount}%
                    </span>
                )}
                <Button
                    size="icon"
                    className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary hover:bg-primary/90"
                    style={{
                        opacity: isAlreadyAdded ? undefined : 0,
                        visibility: isAlreadyAdded ? 'visible' : 'hidden'
                    }}
                    onClick={() => onSubtractCart(product.id)}
                >
                    <X className="h-4 w-4" />
                </Button>
                <Button
                    size="icon"
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary hover:bg-primary/90"
                    onClick={() => onAddToCart(product)}
                >
                    <ShoppingCart className="h-4 w-4" />
                </Button>
            </div>

            {/* Product Info */}
            <div className="p-4">
                {/* <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {product.brand}
                </p> */}
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="price-tag text-lg">${product.price}</span>
                    {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice}
                        </span>
                    )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                    {/* {product.sizes.slice(0, 4).map((size) => (
                        <span
                            key={size}
                            className="text-xs px-2 py-0.5 bg-secondary rounded text-muted-foreground"
                        >
                            {size}
                        </span>
                    ))}
                    {product.sizes.length > 4 && (
                        <span className="text-xs px-2 py-0.5 text-muted-foreground">
                            +{product.sizes.length - 4}
                        </span>
                    )} */}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
