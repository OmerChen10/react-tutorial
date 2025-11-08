

interface SongType {
    name: string;
}

interface PlaylistType {
    title: string;
    songs: SongType[];
}

export type { SongType, PlaylistType };