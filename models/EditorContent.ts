import mongoose from 'mongoose'

const PermissionSchema = new mongoose.Schema({
  email: { type: String, required: true },
  access: { type: String, enum: ['read', 'write'], required: true }
})

const ExplanationSchema = new mongoose.Schema({
  originalText: { type: String, required: true },
  explanation: { type: String, required: true },
  startIndex: { type: Number, required: true },
  endIndex: { type: Number, required: true },
  createdBy: { type: String, required: true }
})

const AiChatSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
})

const EditorContentSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, default: 'Untitled' },
    content: { type: mongoose.Schema.Types.Mixed, required: true },
    permissions: {
      type: [PermissionSchema],
      default: []
    },
    explanations: {
      type: [ExplanationSchema],
      default: []
    },
    aiChats: {
      type: [AiChatSchema],
      default: []
    }
  },
  { timestamps: true }
)

export default mongoose.models.EditorContent ||
  mongoose.model('EditorContent', EditorContentSchema)
