export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  variants: {
    id: string;
    size: string;
    availableForSale: boolean;
  }[];
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_x1",
    title: "Model X-1",
    price: 240,
    description: "The flagship silhouette. Engineered with our proprietary zero-gravity foam and an adaptive optical glass knit upper.",
    images: ["/product-x1-1.jpg", "/product-x1-2.jpg"],
    variants: [
      { id: "var_1", size: "US 8", availableForSale: true },
      { id: "var_2", size: "US 9", availableForSale: true },
      { id: "var_3", size: "US 10", availableForSale: true },
    ]
  },
  // Additional mocked products...
];

// This structure mimics Shopify's Storefront API responses, making it 
// easy to swap out with real GraphQL queries later.
