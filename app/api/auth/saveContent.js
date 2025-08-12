import dbConnect from '../../../lib/dbConnect';
import EditorContent from '../../../models/EditorContent';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'POST') {
    try {
      const { content } = req.body;
      const newContent = new EditorContent({ content });
      await newContent.save();
      res.status(201).json({ success: true, data: newContent });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}
