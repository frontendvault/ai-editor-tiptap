import dbConnect from '../../lib/dbConnect';
import EditorContent from '../../models/EditorContent';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const content = await EditorContent.find().sort({ createdAt: -1 }).limit(1);
      res.status(200).json({ success: true, data: content[0] });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}
