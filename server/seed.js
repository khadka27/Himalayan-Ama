/**
 * Seed every collection with development data.
 *
 *   npm run seed            idempotent: creates what's missing, updates seed records, never duplicates
 *   npm run seed:fresh      wipes the seeded collections first (refused when NODE_ENV=production)
 *
 * Admin login: SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD from .env.
 * If no password is set, a random one is generated and printed once, when the admin is first created.
 *
 * Flats, bookings, reviews and inquiries below are SAMPLE/DEMO data (e.g. to show a client).
 * Demo reviews are never published, so the public Reviews page only shows real (Google) reviews.
 * Replace prices and listings with the real ones before seeding a production database.
 */
const crypto = require("crypto");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env"), quiet: true });

const User = require("./model/Users");
const Banner = require("./model/Banner");
const Flat = require("./model/Flats");
const ServiceOffer = require("./model/ServiceOffers");
const Service = require("./model/Services");
const Booking = require("./model/Bookings");
const Review = require("./model/Reviews");
const Inquiry = require("./model/Inquiries");
const Host = require("./model/Hosts");
const Blog = require("./model/Blogs");
const { upsertHosts } = require("./scripts/seed-hosts");
const { upsertJournal } = require("./scripts/seed-journal");

const MONGO_URI = process.env.MONGODB_URL;
const FRESH = process.argv.includes("--fresh");

const img = (id) => `https://images.unsplash.com/${id}?q=80&w=2000&auto=format&fit=crop`;
const daysFromNow = (n) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + n);
    return d;
};

// ---------------------------------------------------------------- data

const flatsData = [
    {
        flatName: "Aama 1BHK Apartment",
        location: "Street No. 16, Lakeside, Pokhara",
        price: 3500,
        isActive: true,
        imagesUri: [
            img("photo-1502672260266-1c1ef2d93688"),
            img("photo-1600585154340-be6161a56a0c"),
            img("photo-1560448204-e02f11c3d0e2"),
            img("photo-1522708323590-d24dbb6b0267"),
        ],
    },
    {
        flatName: "Garden 1BHK with BBQ Yard",
        location: "Street No. 16, Lakeside, Pokhara",
        price: 3200,
        isActive: true,
        imagesUri: [
            img("photo-1600585154340-be6161a56a0c"),
            img("photo-1555396273-367ea4eb4db5"),
            img("photo-1618221195710-dd6b41faaea6"),
        ],
    },
    {
        flatName: "Upper Floor 1BHK",
        location: "Street No. 16, Lakeside, Pokhara",
        price: 3800,
        isActive: true,
        imagesUri: [
            img("photo-1618221195710-dd6b41faaea6"),
            img("photo-1560448204-e02f11c3d0e2"),
            img("photo-1522708323590-d24dbb6b0267"),
        ],
    },
];

// The Services page already renders 10 built-in amenities; these are additional, non-duplicate ones
// taken from the page's own "What's included" list.
const servicesData = [
    {
        title: "Free Wi-Fi",
        description:
            "Stay connected throughout your visit with complimentary Wi-Fi, useful for planning your trip, keeping in touch, or working remotely during your stay in Pokhara.",
        icon: "Wifi",
        image: img("photo-1499750310107-5fef28a66643"),
        features: ["Complimentary for all guests", "Good for remote work", "Available throughout the apartment"],
        isActive: true,
        order: 1,
    },
    {
        title: "Hot Shower & Fresh Linens",
        description:
            "Fresh linens and towels for every stay, and a hot shower after a day of sightseeing, trekking or exploring Lakeside.",
        icon: "ShowerHead",
        image: img("photo-1618221195710-dd6b41faaea6"),
        features: ["Fresh linens and towels", "Hot water", "Basic toiletries provided"],
        isActive: true,
        order: 2,
    },
];

const bannerData = {
    bannerText: "Book direct with us for the best rate. Message us on WhatsApp.",
    backgroundColor: "#1e4fae",
    textColor: "#ffffff",
    isActive: true,
};

// ---------------------------------------------------------------- steps

async function seedAdmin() {
    const email = process.env.SEED_ADMIN_EMAIL || "admin@himalayanama.com";
    const existing = await User.findOne({ email });
    if (existing) {
        console.log(`  admin exists: ${email} (password unchanged)`);
        return existing;
    }
    const generated = !process.env.SEED_ADMIN_PASSWORD;
    const password = process.env.SEED_ADMIN_PASSWORD || crypto.randomBytes(9).toString("base64url");
    const admin = await User.create({
        userName: "Super Admin",
        email,
        password: await bcrypt.hash(password, 10),
        role: "super",
        isActive: true,
    });
    console.log(`  created admin: ${email}`);
    if (generated) console.log(`  generated password (shown once): ${password}`);
    return admin;
}

async function seedBanner() {
    const banner = await Banner.findOne();
    // Only replace the auto-created default; never overwrite a banner edited in the admin panel.
    const DEFAULT_TEXTS = ["Welcome to Himalayan Yogii!", "Welcome to Himalayan Ama", "Welcome to Himalayan Aama"];
    if (banner && DEFAULT_TEXTS.includes(banner.bannerText)) {
        Object.assign(banner, bannerData);
        await banner.save();
        console.log("  replaced default banner");
    } else if (banner) {
        console.log("  banner exists (left as is)");
    } else {
        await Banner.create(bannerData);
        console.log("  created banner");
    }
}

async function upsertBy(Model, query, data, label) {
    const doc = await Model.findOneAndUpdate(query, { $set: data }, { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true });
    console.log(`  ${label}`);
    return doc;
}

async function seedFlats() {
    const flats = [];
    for (const f of flatsData) {
        flats.push(await upsertBy(Flat, { flatName: f.flatName }, f, `flat: ${f.flatName}`));
    }
    return flats;
}

async function seedServices() {
    for (const s of servicesData) {
        await upsertBy(Service, { title: s.title }, s, `service: ${s.title}`);
    }
}

async function seedOffers(flats) {
    const description = "Seed: early-bird offer";
    await upsertBy(
        ServiceOffer,
        { flat: flats[1]._id, description },
        { flat: flats[1]._id, description, discountPercentage: 10, startDate: daysFromNow(-1), endDate: daysFromNow(30), isActive: true },
        `offer: 10% off ${flats[1].flatName} for 30 days`,
    );
}

async function seedBookings(flats) {
    const bookings = [
        // Confirmed: shows as reserved in the booking calendar.
        { userName: "Sample Guest One", email: "guest.one@example.com", phone: "+977 9800000001", flat: flats[0]._id, startDate: daysFromNow(10), endDate: daysFromNow(14), participants: 2, isVerified: true, status: "confirmed", message: "Seed booking. Arriving by tourist bus from Kathmandu." },
        // Pending: shows up in the admin queue.
        { userName: "Sample Guest Two", email: "guest.two@example.com", phone: "+977 9800000002", flat: flats[2]._id, startDate: daysFromNow(20), endDate: daysFromNow(27), participants: 1, isVerified: false, status: "pending", message: "Seed booking. Long stay, working remotely." },
    ];
    for (const b of bookings) {
        await upsertBy(Booking, { email: b.email, flat: b.flat }, b, `booking: ${b.userName} (${b.status})`);
    }
}

async function seedReviews(flats) {
    const reviews = [
        { userName: "Sample Guest One", userEmail: "guest.one@example.com", flat: flats[0]._id, rating: 5, review: "Demo review for the admin panel. Quiet apartment, easy walk to the lake, and the kitchen had everything we needed.", isPublished: false },
        { userName: "Sample Guest Two", userEmail: "guest.two@example.com", flat: flats[1]._id, rating: 4, review: "Demo review for the admin panel. The BBQ yard was the highlight of our week.", isPublished: false },
        { userName: "Sample Guest Three", userEmail: "guest.three@example.com", flat: flats[2]._id, rating: 5, review: "Demo review for the admin panel. Publish it to see how moderation works.", isPublished: false },
    ];
    for (const r of reviews) {
        await upsertBy(Review, { userEmail: r.userEmail, flat: r.flat }, r, `review: ${r.userName} (${r.isPublished ? "published" : "unpublished"})`);
    }
}

async function seedInquiries(flats) {
    const inquiries = [
        { name: "Sample Inquirer", email: "inquiry.one@example.com", phone: "+977 9800000003", flat: "General Inquiry", message: "Seed inquiry. Do you offer airport pickup?" },
        { name: "Sample Inquirer Two", email: "inquiry.two@example.com", flat: `Apartment Inquiry: ${flats[0].flatName}`, message: "Seed inquiry. Is the apartment free for two weeks next month?" },
    ];
    for (const i of inquiries) {
        await upsertBy(Inquiry, { email: i.email }, i, `inquiry: ${i.name}`);
    }
}

async function wipe() {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Refusing --fresh with NODE_ENV=production.");
    }
    // Users are kept so an existing admin login keeps working.
    const models = [Banner, Flat, ServiceOffer, Service, Booking, Review, Inquiry, Host, Blog];
    for (const M of models) {
        const { deletedCount } = await M.deleteMany({});
        console.log(`  cleared ${M.collection.name} (${deletedCount})`);
    }
}

// ---------------------------------------------------------------- run

(async () => {
    if (!MONGO_URI) {
        console.error("MONGODB_URL is not set in server/.env");
        process.exit(1);
    }
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`Connected to ${mongoose.connection.name}`);

        if (FRESH) {
            console.log("Wiping seeded collections");
            await wipe();
        }

        console.log("Admin");
        await seedAdmin();
        console.log("Banner");
        await seedBanner();
        console.log("Flats");
        const flats = await seedFlats();
        console.log("Services");
        await seedServices();
        console.log("Offers");
        await seedOffers(flats);
        console.log("Bookings");
        await seedBookings(flats);
        console.log("Reviews");
        await seedReviews(flats);
        console.log("Inquiries");
        await seedInquiries(flats);
        console.log("Hosts");
        await upsertHosts();
        console.log("Journal");
        await upsertJournal();

        console.log("\nDone.");
        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error("Seeding failed:", err);
        await mongoose.disconnect().catch(() => {});
        process.exit(1);
    }
})();
