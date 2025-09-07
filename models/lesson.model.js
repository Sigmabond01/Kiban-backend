import mongoose from "mongoose";

const Schema = mongoose.Schema;

const lessonSchema = new Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    lessonId: {
        type: Number,
        required: true
    },
    level: {
        type: String,
        enum: ['N5', 'N4'],
        required: true
    },
    type: {
        type: String,
        enum: ['Vocabulary', 'Grammar'],
        required: true
    },
    status: {
        type: String,
        enum: ['complete', 'incomplete'],
        default: 'incomplete'
    }
});

lessonSchema.index({ userId: 1, lessonId: 1, level: 1, type: 1 }, { unique: true });

export const Lesson = mongoose.model("Lesson", lessonSchema);