import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: 60,
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String, // Hashed
        required: [true, 'Please provide a password'],
        select: false, // Do not return by default
    },
    role: {
        type: String,
        enum: ['student', 'parent', 'teacher', 'admin'],
        default: 'student',
    },
    // Student Specific Fields
    grade: {
        type: String,
        enum: ['8', '9', '10', '11', '12'],
        required: function () { return this.role === 'student'; },
    },
    curriculum: {
        type: String,
        enum: ['CAPS', 'IEB'],
        required: function () { return this.role === 'student'; },
    },
    subjects: [{
        type: String,
    }],
    parentEmail: {
        type: String,
    },
    status: {
        type: String,
        enum: ['active', 'pending', 'suspended'],
        default: 'active',
    },
    // Meta
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
