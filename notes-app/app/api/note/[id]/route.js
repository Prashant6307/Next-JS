import { connectDb } from "@/lib/db";
import { Note } from "@/lib/model/Note";

export async function DELETE (req, {params}) {
    await connectDb()

    const {id} = await params

    await Note.findByIdAndDelete(id)

    return Response.json({message:"Note deleted successfully"})
}
export async function PUT (req, {params}) {
    await connectDb()

    const {id} = await params
    const {title, content} = await req.json()

    const note = await Note.findByIdAndUpdate(id, {title, content}, {returnDocument: "after"})

    return Response.json({note})
}
