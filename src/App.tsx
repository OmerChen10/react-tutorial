import { Box, Stack } from "@mui/material";
import SongQueue from "./SongQueue";
import { useState } from "react";
import SongPlayer from "./SongPlayer";
import type { SongType } from "./common/models";
import Song from "./Song";
import { SongProvider } from "./providers/SongProvider";


function App() {

    const [currentSong, setCurrentSong] = useState<SongType>({ name: "No song playing" });

    const songs: SongType[] = [
        { name: "Song 1" },
        { name: "Song 2" },
        { name: "Song 3" },
    ];

    return (
        <SongProvider currentSong={currentSong} setCurrentSong={setCurrentSong}>
            <Stack sx={{ height: '100%', width: '100%', bgcolor: "azure", direction: 'row' }}>
                <Stack sx={{ height: '100%', width: '20%', bgcolor: "orange", direction: 'column' }}>
                    <SongQueue />
                    <SongPlayer/>
                </Stack>
                <Stack sx={{ height: '100%', width: '80%', bgcolor: "lightblue" }}>
                    {songs.map((song, index) => (
                        <Song song={song} key={index}/>
                    ))}
                </Stack>
            </Stack>
        </SongProvider>
    )
}

export default App