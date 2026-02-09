import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const products = [
    // Gold Anklets
    {
        name: "Classic Gold Chain Anklet",
        category: "gold",
        price: 12500,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        description: "Elegant 22K gold chain anklet with traditional design. Perfect for daily wear and special occasions.",
        stock: 50
    },
    {
        name: "Gold Beaded Payal",
        category: "gold",
        price: 15800,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        description: "Beautiful gold beaded anklet with intricate craftsmanship. Adds grace to your feet.",
        stock: 30
    },
    {
        name: "Designer Gold Anklet with Bells",
        category: "gold",
        price: 18900,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        description: "Stunning designer gold anklet featuring delicate bells. Creates a melodious sound with every step.",
        stock: 25
    },
    {
        name: "Gold Floral Pattern Anklet",
        category: "gold",
        price: 14200,
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500",
        description: "Exquisite gold anklet with floral patterns. A timeless piece for traditional attire.",
        stock: 40
    },
    {
        name: "Minimalist Gold Anklet",
        category: "gold",
        price: 9800,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500",
        description: "Simple yet elegant minimalist gold anklet. Perfect for modern fashion.",
        stock: 60
    },
    {
        name: "Gold Charm Anklet",
        category: "gold",
        price: 16500,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        description: "Charming gold anklet with decorative charms. A statement piece for any outfit.",
        stock: 35
    },

    // Rose Gold Anklets
    {
        name: "Rose Gold Delicate Chain",
        category: "rosegold",
        price: 8900,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        description: "Delicate rose gold chain anklet. Perfect blend of modern and traditional style.",
        stock: 55
    },
    {
        name: "Rose Gold Heart Charm Anklet",
        category: "rosegold",
        price: 11200,
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500",
        description: "Romantic rose gold anklet with heart charms. Ideal for gifting to loved ones.",
        stock: 45
    },
    {
        name: "Rose Gold Layered Anklet",
        category: "rosegold",
        price: 13500,
        image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500",
        description: "Trendy layered rose gold anklet. Makes a bold fashion statement.",
        stock: 30
    },
    {
        name: "Rose Gold Beaded Anklet",
        category: "rosegold",
        price: 10800,
        image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=500",
        description: "Beautiful rose gold beaded design. Adds elegance to any look.",
        stock: 40
    },
    {
        name: "Rose Gold Infinity Anklet",
        category: "rosegold",
        price: 12900,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        description: "Symbolic infinity design in rose gold. Represents eternal beauty.",
        stock: 35
    },
    {
        name: "Rose Gold Adjustable Anklet",
        category: "rosegold",
        price: 9500,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        description: "Versatile adjustable rose gold anklet. Fits all sizes comfortably.",
        stock: 50
    },

    // Silver Anklets
    {
        name: "Sterling Silver Classic Anklet",
        category: "silver",
        price: 4500,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        description: "Pure sterling silver classic design. Timeless elegance at affordable price.",
        stock: 70
    },
    {
        name: "Silver Oxidized Payal",
        category: "silver",
        price: 5800,
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500",
        description: "Traditional oxidized silver payal. Perfect for ethnic wear.",
        stock: 60
    },
    {
        name: "Silver Anklet with Ghungroo",
        category: "silver",
        price: 6200,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500",
        description: "Classic silver anklet with ghungroo bells. Traditional Indian design.",
        stock: 55
    },
    {
        name: "Modern Silver Chain Anklet",
        category: "silver",
        price: 3900,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        description: "Contemporary silver chain design. Perfect for casual wear.",
        stock: 80
    },
    {
        name: "Silver Charm Anklet Set",
        category: "silver",
        price: 7500,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        description: "Set of two silver anklets with charms. Great value pack.",
        stock: 45
    },
    {
        name: "Silver Filigree Anklet",
        category: "silver",
        price: 8900,
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500",
        description: "Intricate filigree work in pure silver. Artisan crafted masterpiece.",
        stock: 30
    },

    // Traditional Anklets
    {
        name: "Temple Design Gold Plated Payal",
        category: "traditional",
        price: 6800,
        image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500",
        description: "Traditional temple design gold plated payal. Sacred and beautiful.",
        stock: 40
    },
    {
        name: "Kundan Work Traditional Anklet",
        category: "traditional",
        price: 9200,
        image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=500",
        description: "Exquisite kundan work on traditional anklet. Perfect for weddings.",
        stock: 25
    },
    {
        name: "Antique Finish Payal",
        category: "traditional",
        price: 7500,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        description: "Antique finish traditional payal. Vintage charm meets modern style.",
        stock: 35
    },
    {
        name: "Rajasthani Traditional Anklet",
        category: "traditional",
        price: 8800,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        description: "Authentic Rajasthani design with colorful stones. Cultural heritage piece.",
        stock: 30
    },
    {
        name: "Meenakari Work Payal",
        category: "traditional",
        price: 10500,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        description: "Beautiful meenakari enamel work. Traditional Indian craftsmanship.",
        stock: 20
    },
    {
        name: "Bridal Heavy Payal Set",
        category: "traditional",
        price: 15800,
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500",
        description: "Heavy bridal payal set with intricate designs. Perfect for wedding ceremonies.",
        stock: 15
    }
];

async function seedProducts() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing products
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing products');

        // Insert new products
        await Product.insertMany(products);
        console.log(`✅ Successfully seeded ${products.length} products`);

        // Display summary
        const goldCount = products.filter(p => p.category === 'gold').length;
        const roseGoldCount = products.filter(p => p.category === 'rosegold').length;
        const silverCount = products.filter(p => p.category === 'silver').length;
        const traditionalCount = products.filter(p => p.category === 'traditional').length;

        console.log('\n📊 Product Summary:');
        console.log(`   Gold Anklets: ${goldCount}`);
        console.log(`   Rose Gold Anklets: ${roseGoldCount}`);
        console.log(`   Silver Anklets: ${silverCount}`);
        console.log(`   Traditional Anklets: ${traditionalCount}`);
        console.log(`   Total: ${products.length}\n`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding products:', error);
        process.exit(1);
    }
}

seedProducts();
