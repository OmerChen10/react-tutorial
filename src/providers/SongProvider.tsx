import { createContext } from "react"
import type { SongType } from "../common/models";


interface SongContextType {
    currentSong: SongType;
    setCurrentSong: (song: SongType) => void;
}

const SongContext = createContext<SongContextType>(null!);

interface props {
    currentSong: SongType;
    setCurrentSong: (song: SongType) => void;
    children: React.ReactNode;
}

function SongProvider({ children, currentSong, setCurrentSong }: props) {

    return <SongContext.Provider value={{ currentSong, setCurrentSong }}>
        {children}
    </SongContext.Provider>
}

export { SongProvider, SongContext };