
import { notFound } from 'next/navigation'
import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'
import Editor from '../components/Editor'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export const dynamic = 'force-dynamic' 

interface DocType {
  _id: string
  title: string
  content: any
  userId: string
  explanations: {
    _id?: string
    originalText: string
    explanation: string
    startIndex: number
    endIndex: number
    createdBy: string
  }[]
  permissions: {
    email: string
    access: 'read' | 'write'
  }[]
}

interface Props {
  params: { id: string }
}

const getDocumentById = async (id: string): Promise<DocType | null> => {
  try {
    await connectDB()
    const rawDoc = await EditorContent.findById(id).lean()
    return rawDoc as unknown as DocType
  } catch {
    return null
  }
}

export default async function EditorPage({ params }: Props) {
  const resolvedParams = await params
  const id = resolvedParams.id
  const session = await getServerSession(authOptions)
  const currentUserEmail = session?.user?.email?.toLowerCase()
  const doc = await getDocumentById(id)

  if (!doc) return notFound()

  const isOwner = doc.userId === currentUserEmail
  const hasWriteAccess = doc.permissions.some(
    (p) => p.email.toLowerCase() === currentUserEmail && p.access === 'write'
  )

  const editable = isOwner || hasWriteAccess

  return (
    <Editor
      initialContent={doc.content}
      docId={doc._id.toString()}
      documentTitle={doc.title}
      explanations={doc.explanations.map(e => ({
        ...e,
        _id: e._id?.toString(), 
      }))}
      editable={editable}
      isOwner={isOwner}
    />
  )
}


