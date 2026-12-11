import { isSupabaseConfigured, supabase } from './supabase.js'

const notesTable = 'visitor_notes'
const doodlesBucket = 'visitor-doodles'
const noteColumns = 'id, message, author, color, image_path, created_at'
const maxDoodleBytes = 200 * 1024

function requireSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Visitor notes are not configured. Add the Supabase settings and reload.')
  }
  return supabase
}

function toVisitorPost(row, client) {
  return {
    id: row.id,
    message: row.message,
    author: row.author,
    color: row.color,
    imagePath: row.image_path,
    image: row.image_path
      ? client.storage.from(doodlesBucket).getPublicUrl(row.image_path).data.publicUrl
      : null,
  }
}

export async function fetchVisitorPosts() {
  const client = requireSupabase()
  const posts = []
  const pageSize = 200

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client
      .from(notesTable)
      .select(noteColumns)
      .order('created_at', { ascending: true })
      .order('id', { ascending: true })
      .range(offset, offset + pageSize - 1)

    if (error) throw error
    posts.push(...data.map((row) => toVisitorPost(row, client)))
    if (data.length < pageSize) return posts
  }
}

export function subscribeToVisitorPosts(refresh) {
  const client = requireSupabase()
  const channel = client
    .channel(`visitor-notes-${crypto.randomUUID()}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: notesTable }, refresh)
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') refresh()
    })

  return () => { void client.removeChannel(channel) }
}

export async function createVisitorNote({ message, author, color }) {
  const client = requireSupabase()
  const { data, error } = await client
    .from(notesTable)
    .insert({ message, author, color, image_path: null })
    .select(noteColumns)
    .single()

  if (error) throw error
  return toVisitorPost(data, client)
}

export async function createVisitorDoodle(blob, color) {
  const client = requireSupabase()
  if (blob.size > maxDoodleBytes) {
    throw new Error('This drawing is too large to post. Please simplify it and try again.')
  }

  const path = `${crypto.randomUUID()}.png`
  const storage = client.storage.from(doodlesBucket)
  const { error: uploadError } = await storage.upload(path, blob, {
    contentType: 'image/png',
    upsert: false,
  })

  if (uploadError) throw uploadError

  const { data, error: insertError } = await client
    .from(notesTable)
    .insert({ message: null, author: 'a visitor', color, image_path: path })
    .select(noteColumns)
    .single()

  if (insertError) {
    const { error: cleanupError } = await storage.remove([path])
    if (cleanupError) {
      console.error('Unable to clean up an unlisted visitor drawing.', cleanupError)
    }
    throw insertError
  }

  return toVisitorPost(data, client)
}

export async function deleteVisitorPost(post) {
  const client = requireSupabase()
  const { error } = await client
    .from(notesTable)
    .delete()
    .eq('id', post.id)

  if (error) throw error

  if (post.imagePath) {
    const { error: storageError } = await client.storage
      .from(doodlesBucket)
      .remove([post.imagePath])
    if (storageError) {
      throw new Error(`The post was deleted, but its drawing could not be removed from storage: ${storageError.message}`)
    }
  }
}
