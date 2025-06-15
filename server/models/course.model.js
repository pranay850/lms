import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    courseTitle: {
        type: String,
        required: true
    },
    subTitle: { type: String }, 
    description: { type: String },
    category: {
        type: String,
        required: true
    },
    courseLevel: {
        type: String,
        enum: ["Beginner", "Medium", "Advance"]
    },
coursePrice: {
  type: Number,
  default: 0, // ✅ Ensures free courses default to 0 price
  required: function () { return !this.isFree; }, // Only required if not free
},
    courseThumbnail: {
        type: String
    },
    enrolledStudents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    lectures: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lecture"
        }
    ],
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    isPublished: {
        type: Boolean,
        default: false
    },
    isFree: {
        type: Boolean,
        default: false // NEW FIELD FOR FREE COURSES
    }

}, { timestamps: true });

export const Course = mongoose.model("Course", courseSchema);