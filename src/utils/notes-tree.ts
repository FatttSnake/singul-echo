import type { CollectionEntry } from 'astro:content'

export type NoteEntry = CollectionEntry<'notes'>

export interface NoteNode {
    type: 'note'
    name: string
    path: string
    title: string
    order: number
}

export interface FolderNode {
    type: 'folder'
    idPath: string
    name: string
    children: TreeNode[]
    order: number
}

export type TreeNode = NoteNode | FolderNode

const NOTES_BASE = 'src/content/notes/'

const pretty = (seg: string) =>
    seg
        .split('-')
        .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w))
        .join(' ')

const displaySegments = (note: NoteEntry): string[] => {
    const idSegs = note.id.split('/')
    const fp = note.filePath?.replace(/\\/g, '/')

    let rel: string | null = null
    if (fp) {
        const idx = fp.indexOf(NOTES_BASE)
        if (idx !== -1) {
            rel = fp.slice(idx + NOTES_BASE.length)
        }
    }
    if (!rel) {
        return idSegs.map(pretty)
    }

    const segs = rel.split('/')
    const file = segs.pop() ?? ''
    const isIndex = /^index\.(md|mdx)$/i.test(file)
    const display = isIndex ? segs : [...segs, file.replace(/\.(md|mdx)$/i, '')]

    return display.length === idSegs.length ? display : idSegs.map(pretty)
}

export const buildNotesTree = (notes: NoteEntry[]): TreeNode[] => {
    const root: TreeNode[] = []

    const insert = (
        nodes: TreeNode[],
        idSegs: string[],
        dispSegs: string[],
        prefixId: string,
        note: NoteEntry
    ) => {
        const [idHead, ...idRest] = idSegs
        const [dispHead, ...dispRest] = dispSegs
        const idPath = prefixId ? `${prefixId}/${idHead}` : idHead

        if (idRest.length === 0) {
            nodes.push({
                type: 'note',
                name: dispHead,
                path: note.id,
                title: note.data.title,
                order: note.data.order
            })
            return
        }

        let folder = nodes.find((n): n is FolderNode => n.type === 'folder' && n.idPath === idPath)
        if (!folder) {
            folder = { type: 'folder', idPath, name: dispHead, children: [], order: Infinity }
            nodes.push(folder)
        }
        insert(folder.children, idRest, dispRest, idPath, note)
    }

    for (const note of notes) {
        insert(root, note.id.split('/'), displaySegments(note), '', note)
    }

    return sortNodes(root)
}

const sortNodes = (nodes: TreeNode[]): TreeNode[] => {
    for (const n of nodes) {
        if (n.type === 'folder') {
            n.children = sortNodes(n.children)
        }
    }

    return nodes.sort((a, b) => {
        if (a.order !== b.order) {
            return a.order - b.order
        }
        if (a.type !== b.type) {
            return a.type == 'folder' ? -1 : 1
        }

        const at = a.type === 'note' ? a.title : pretty(a.name)
        const bt = b.type === 'note' ? b.title : pretty(b.name)

        // Directories prefixed with `~` (such as `~Miscellaneous`) are always listed last.
        const aLast = at.startsWith('~')
        const bLast = bt.startsWith('~')
        if (aLast !== bLast) {
            return aLast ? 1 : -1
        }

        return at.replace(/^~+/, '').localeCompare(bt.replace(/^~+/, ''), 'zh-Hans-CN')
    })
}

export interface FlatItem {
    type: 'note' | 'folder'
    depth: number
    title: string
    path: string
}

export const flattenTree = (nodes: TreeNode[], depth = 0): FlatItem[] => {
    const out: FlatItem[] = []
    for (const n of nodes) {
        if (n.type === 'folder') {
            out.push({ type: 'folder', depth, title: n.name, path: n.idPath })
            out.push(...flattenTree(n.children, depth + 1))
        } else {
            out.push({ type: 'note', depth, title: n.title, path: n.path })
        }
    }

    return out
}
