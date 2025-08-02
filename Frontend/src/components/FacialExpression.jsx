import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import  "./FacialExpression.css";
import axios from 'axios'

const FaceDetection = ( {setSongs} ) => {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [expression, setExpression] = useState("");

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models"; // Make sure models are in public/models
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
      setLoading(false);
      startVideo();
    };

    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: {} })
      .then((stream) => (videoRef.current.srcObject = stream))
      .catch((err) => console.error("Camera error:", err));
  };

  const handleVideoPlay = async () => {
    
      if (!videoRef.current || videoRef.current.readyState !== 4) return;

      const detections = await faceapi
        .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions();

        if(!detections || detections.length === 0){
          console.log("no face detectaed")
          return
        }
      
        let mostProbableExpression = 0;
        let _expression = ''
        for(const expression of Object.keys(detections[0].expressions)){
          if (detections[0].expressions[expression]> mostProbableExpression){
            mostProbableExpression = detections[0].expressions[expression]
            _expression = expression
          }
        }

       setExpression(_expression)

       axios.get(`http://localhost:3000/songs?mood=${_expression}`)
       .then(response => {
        console.log(response.data)
        setSongs(response.data.songs)
       })
    
  };

  return (
    <div className="videopage">
      {loading ? <p className="cam-text">Loading face models...</p> : null}
      <video
        ref={videoRef}
        autoPlay
        muted
        className="video-feed"
      />
      
      <div>
        <p className="expression">
        Expression: {expression || "Detecting..."}
      </p>
      <button onClick={handleVideoPlay} className="detect-btn">Detect-mood</button>
      </div>
    </div>
  );
};

export default FaceDetection;
