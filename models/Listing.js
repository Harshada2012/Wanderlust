const mongoose = require("mongoose");
const Review = require("./Review.js");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        require: true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            type: String,
            default: "https://unsplash.com/photos/a-road-in-the-middle-of-a-forest-with-mountains-in-the-distance-Cb4Hj04H708",
        }
        // set: (v) =>
        //     v === ""
        //         ? "https://unsplash.com/photos/a-road-in-the-middle-of-a-forest-with-mountains-in-the-distance-Cb4Hj04H708"
        //         : v,
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    };
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;