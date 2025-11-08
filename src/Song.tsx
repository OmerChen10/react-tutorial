import { Box, Button } from "@mui/material";
import type { SongType } from "./common/models";
import { useContext } from "react";
import { SongContext } from "./providers/SongProvider";

interface props {
    song: SongType
}

function Song({ song }: props) {

    const { setCurrentSong } = useContext(SongContext);

    return <Box>
        {song.name}
        <Button onClick={() => setCurrentSong(song)} variant="contained" size="small" sx={{ marginLeft: 2 }}>
            ▶️
        </Button>
    </Box>
}

export default Song