import ProductCard from "./ProductCard";

export interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    // sizes: string[];
    // brand: string;
    // gender: string;
}

interface ProductGridProps {
    products: Product[];
    onAddToCart: (product: Product) => void;
}

const ProductGrid = ({ products, onAddToCart }: ProductGridProps) => {

    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="text-6xl mb-4">🛹</div>
                <h3 className="font-display text-2xl text-foreground mb-2">
                    No hay productos
                </h3>
                <p className="text-muted-foreground text-center">
                    Intenta ajustar los filtros para ver más productos
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    index={index}
                />
            ))}
        </div>
    );
};

export default ProductGrid;