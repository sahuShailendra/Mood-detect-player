import React, { useRef, useState } from "react";
import "./Songs.css";

const Songs = ( {songs} ) => {
  const audioRef = useRef([]);
  const [PlayingIndex, setIsPlaying] = useState(null)

  const togglePlay = (index) => {
    const currentAudio = audioRef.current[index]
    if(PlayingIndex !== null && PlayingIndex !== index){
      const preAudio = audioRef.current[PlayingIndex]
      if(preAudio){
        preAudio.pause();
        preAudio.currentTime = 0;
      }
    }

    if(currentAudio.paused){
      currentAudio.play();
      setIsPlaying(index)
    }else {
      currentAudio.pause()
      setIsPlaying(null)
    }
  }
  
  return (
    <div className="songs">
      <h2>Recommended Songs</h2>
      <div className="songs-list">
        {songs.map((song, index) => (
          <div className="song" key={index}>
            <div className="title">
              <h4>{song.title}</h4>
              <h4>{song.artist} </h4>
            </div>
            <div className="play-icon">

              <audio ref={el => audioRef.current[index] = el} src={song.audio}></audio>
              <button onClick={()=> togglePlay(index)}>
                {PlayingIndex === index ? <i className="ri-pause-circle-line"></i> : <i className="ri-play-circle-fill"></i> }
              </button>
            </div>
          </div>
        ))
        }
      </div>
    </div>
  );
};

export default Songs;
