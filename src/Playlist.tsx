import { Stack } from "@mui/material";
import type { SongType } from "./common/models";
import { useState } from "react";
import Song from "./Song";



function Playlist() {

    const [songs, setSongs] = useState<SongType[]>([]);

    return <Stack>
        {songs.map((song, index) => (
            <Song song={song} key={index}/>
        ))}
    </Stack>
}