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
    name: string
    path: string
    children: TreeNode[]
    order: number
}

export type TreeNode = NoteNode | FolderNode

const pretty = (seg: string) =>
    seg
        .split('-')
        .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w))
        .join(' ')

export const buildNotesTree = (notes: NoteEntry[]): TreeNode[] => {
    const root: TreeNode[] = []

    const insert = (nodes: TreeNode[], segs: string[], prefix: string, note: NoteEntry) => {
        const [head, ...rest] = segs
        const path = prefix ? `${prefix}/${head}` : head

        if (rest.length === 0) {
            nodes.push({
                type: 'note',
                name: head,
                path: note.id,
                title: note.data.title,
                order: note.data.order
            })
            return
        }

        let folder = nodes.find((n): n is FolderNode => n.type === 'folder' && n.name === head)
        if (!folder) {
            folder = { type: 'folder', name: head, path, children: [], order: Infinity }
            nodes.push(folder)
        }
        insert(folder.children, rest, path, note)
    }

    for (const note of notes) {
        insert(root, note.id.split('/'), '', note)
    }

    return sortNodes(root)
}

const sortNodes = (nodes: TreeNode[]): TreeNode[] => {
    for (const n of nodes) {
        if (n.type === 'folder') {
            n.children = sortNodes(n.children)
            if (n.children.length) {
                n.order = Math.min(...n.children.map((c) => c.order))
            }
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

        return at.localeCompare(bt, 'zh-Hans-CN')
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
            out.push({ type: 'folder', depth, title: pretty(n.name), path: n.path })
            out.push(...flattenTree(n.children, depth + 1))
        } else {
            out.push({ type: 'note', depth, title: n.title, path: n.path })
        }
    }

    return out
}
