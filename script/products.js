/* =========================================================
   NOVIXA PRODUCT DATABASE
   Both SHOP and PRODUCT DETAILS use this same file.
========================================================= */

const products = [

    {
        id: 1,
        name: "Classic Black T-Shirt",
        category: "Clothing",
        price: 15000,
        oldPrice: 20000,
        rating: 5,
        reviews: 42,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        description:
            "A premium classic T-shirt made from soft and comfortable cotton. Perfect for everyday casual wear.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Blue"]
    },


    {
        id: 2,
        name: "Premium Sneakers",
        category: "Shoes",
        price: 45000,
        oldPrice: 55000,
        rating: 5,
        reviews: 68,
        badge: "-18%",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        description:
            "Comfortable and stylish sneakers designed for everyday movement and casual outfits.",
        sizes: ["40", "41", "42", "43", "44"],
        colors: ["Red", "Black", "White"]
    },


    {
        id: 3,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 38000,
        oldPrice: 48000,
        rating: 5,
        reviews: 91,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        description:
            "Enjoy clear sound and comfortable listening with these modern wireless headphones.",
        sizes: [],
        colors: ["Black", "White"]
    },


    {
        id: 4,
        name: "Classic Backpack",
        category: "Bags",
        price: 25000,
        oldPrice: 32000,
        rating: 5,
        reviews: 35,
        badge: "-20%",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        description:
            "A stylish everyday backpack with enough space for your essentials.",
        sizes: [],
        colors: ["Black", "Brown", "Blue"]
    },


    {
        id: 5,
        name: "Premium Hoodie",
        category: "Clothing",
        price: 28000,
        oldPrice: 35000,
        rating: 5,
        reviews: 54,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        description:
            "Warm and comfortable premium hoodie suitable for casual everyday outfits.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Black", "Gray", "White"]
    },


    {
        id: 6,
        name: "Classic Wrist Watch",
        category: "Watches",
        price: 30000,
        oldPrice: 40000,
        rating: 5,
        reviews: 47,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        description:
            "A simple and elegant wrist watch designed to complement both casual and formal outfits.",
        sizes: [],
        colors: ["Black", "Silver", "Gold"]
    },


    {
        id: 7,
        name: "Fashion Sunglasses",
        category: "Accessories",
        price: 12000,
        oldPrice: 16000,
        rating: 5,
        reviews: 29,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
        description:
            "Modern sunglasses with a stylish frame for everyday fashion.",
        sizes: [],
        colors: ["Black", "Brown"]
    },


    {
        id: 8,
        name: "Casual Blue Jeans",
        category: "Clothing",
        price: 22000,
        oldPrice: 28000,
        rating: 5,
        reviews: 63,
        badge: "-21%",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
        description:
            "Comfortable classic jeans made for everyday casual wear.",
        sizes: ["30", "32", "34", "36", "38"],
        colors: ["Blue", "Black"]
    },

    {
        id: 9,
        name: "Classic Black T-Shirt",
        category: "Clothing",
        price: 25000,
        oldPrice: 38000,
        rating: 8,
        reviews: 92,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        description:
            "A premium classic T-shirt made from soft and comfortable cotton. Perfect for everyday casual wear.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Blue"]
    },


    {
        id: 10,
        name: "Premium Sneakers",
        category: "Shoes",
        price: 85000,
        oldPrice: 105000,
        rating: 3,
        reviews: 48,
        badge: "-18%",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        description:
            "Comfortable and stylish sneakers designed for everyday movement and casual outfits.",
        sizes: ["40", "41", "42", "43", "44"],
        colors: ["Red", "Black", "White"]
    },


    {
        id: 11,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 8000,
        oldPrice: 10000,
        rating: 30,
        reviews: 201,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        description:
            "Enjoy clear sound and comfortable listening with these modern wireless headphones.",
        sizes: [],
        colors: ["Black", "White"]
    },


    {
        id: 12,
        name: "Classic Backpack",
        category: "Bags",
        price: 6000,
        oldPrice: 9000,
        rating: 5,
        reviews: 85,
        badge: "-20%",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        description:
            "A stylish everyday backpack with enough space for your essentials.",
        sizes: [],
        colors: ["Black", "Brown", "Blue"]
    },


    {
        id: 13,
        name: "Premium Hoodie",
        category: "Clothing",
        price: 28000,
        oldPrice: 35000,
        rating: 5,
        reviews: 54,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        description:
            "Warm and comfortable premium hoodie suitable for casual everyday outfits.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Black", "Gray", "White"]
    },


    {
        id: 13,
        name: "Classic Wrist Watch",
        category: "Watches",
        price: 30000,
        oldPrice: 40000,
        rating: 5,
        reviews: 47,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        description:
            "A simple and elegant wrist watch designed to complement both casual and formal outfits.",
        sizes: [],
        colors: ["Black", "Silver", "Gold"]
    },


    {
        id: 15,
        name: "Fashion Sunglasses with chains",
        category: "Accessories",
        price: 12000,
        oldPrice: 16000,
        rating: 5,
        reviews: 29,
        badge: "-25%",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
        description:
            "Modern sunglasses with a stylish frame for everyday fashion.",
        sizes: [],
        colors: ["Black", "Brown"]
    },


    {
        id: 16,
        name: "Casual Black Jeans",
        category: "Clothing",
        price: 22000,
        oldPrice: 28000,
        rating: 5,
        reviews: 63,
        badge: "-21%",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
        description:
            "Comfortable classic jeans made for everyday casual wear.",
        sizes: ["30", "32", "34", "36", "38"],
        colors: ["Blue", "Black"]
    }


];

