import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Loader2 } from "lucide-react";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

interface ProductCardProps {
  product: ShopifyProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem, isLoading } = useCartStore();
  const { node } = product;
  const firstVariant = node.variants.edges[0]?.node;
  const imageUrl = node.images.edges[0]?.node?.url;
  const price = node.priceRange.minVariantPrice;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!firstVariant) return;
    
    await addItem({
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || []
    });
    
    toast.success("Added to cart", {
      description: node.title,
      position: "top-center"
    });
  };

  return (
    <Link 
      to={`/product/${node.handle}`}
      className="group block bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-300"
    >
      {/* Image */}
      <div className="aspect-[3/4] overflow-hidden bg-secondary/20">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={node.images.edges[0]?.node?.altText || node.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <ShoppingBag className="w-12 h-12" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {node.title}
        </h3>
        {node.description && (
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {node.description}
          </p>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary">
            {price.currencyCode} {parseFloat(price.amount).toLocaleString()}
          </span>
          <Button 
            size="sm" 
            variant="gold"
            onClick={handleAddToCart}
            disabled={isLoading || !firstVariant?.availableForSale}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 mr-1" />
                Add
              </>
            )}
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
