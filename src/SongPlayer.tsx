import { Box } from "@mui/material";
import { useContext } from "react";
import { SongContext } from "./providers/SongProvider";


function SongPlayer() {

    const { currentSong } = useContext(SongContext);

    return (
        <Box sx={{ height: '25%', bgcolor: "lightgreen" }}>
            {currentSong.name}
        </Box>
    )
}

export default SongPlayer