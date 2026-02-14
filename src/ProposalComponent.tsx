/* eslint-disable react-hooks/purity */
import  { useState, useRef } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Fade,
} from "@mui/material";
import Confetti from "react-confetti";

// Import your mp3 from src folder
import loveAudio from "../public/love.mp3"; // place love.mp3 inside src folder

const ProposalComponent = () => {
  const [step, setStep] = useState(0);
  const [love, setLove] = useState(false);
  const audioRef = useRef(new Audio(loveAudio));

  // Play music on first button click
  const startMusic = () => {
    const audio = audioRef.current;
    audio.loop = true;
    audio.volume = 0.6;
    audio.play().catch(() => {});
  };

  const steps = [
    {
      title: "My Love Saba ❤️",
      description:
        "Hi Saba, this little world was built by Touseeq, just to remind you how special you are to me.",
      button: "Continue 💕",
    },
    {
      title: "From Touseeq’s Heart 🥹",
      description:
        "I love you, my begum Saba. You are my peace, my strength, and my happiness.",
      button: "Read More 🤍",
    },
    {
      title: "Forever Promise 🌹",
      description:
        "Saba, no matter what life brings, I promise to stand by you, love you, and choose you every single day.",
      button: "One Last Thing 😌",
    },
    {
      title: "Always & Forever 💍",
      description:
        "Saba, thank you for being my wife, my partner, and my best friend. Yours always — Touseeq ❤️",
      button: "I Love You 💖",
    },
  ];

  return (
    <Box
      sx={{
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top left, #ff9a9e 0%, #fad0c4 100%)",
        position: "relative",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {love && <Confetti recycle={false} numberOfPieces={400} />}

      {/* Floating Hearts & Flowers */}
      {[...Array(20)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 18}px`,
            animation: `float ${4 + Math.random() * 4}s infinite ease-in-out`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        >
          {Math.random() > 0.5 ? "🌸" : "💖"}
        </Box>
      ))}

      <Fade in timeout={1000}>
        <Card
          sx={{
            width: { xs: 320, sm: 440 },
            textAlign: "center",
            borderRadius: 5,
            boxShadow: 20,
            p: 3,
            zIndex: 2,
            background:
              "linear-gradient(to bottom right, rgba(255,255,255,0.9), rgba(255,255,255,0.7))",
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "#e91e63" }}
            >
              {love ? "Touseeq ❤️ Saba" : steps[step].title}
            </Typography>

            <Typography
              sx={{ mb: 4, fontSize: { xs: "0.9rem", sm: "1rem" } }}
            >
              {love
                ? "Saba, you are my today, my tomorrow, and my forever. I love you endlessly. — Touseeq ❤️"
                : steps[step].description}
            </Typography>

            {!love && step < steps.length - 1 && (
              <Button
                variant="contained"
                size="large"
                onClick={() => {
                  if (step === 0) startMusic();
                  setStep(step + 1);
                }}
                sx={{
                  backgroundColor: "#e91e63",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  "&:hover": {
                    backgroundColor: "#d81b60",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {steps[step].button}
              </Button>
            )}

            {!love && step === steps.length - 1 && (
              <Button
                variant="contained"
                size="large"
                onClick={() => {
                  startMusic();
                  setLove(true);
                }}
                sx={{
                  backgroundColor: "#4caf50",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  "&:hover": {
                    backgroundColor: "#388e3c",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {steps[step].button}
              </Button>
            )}

            {/* Built by Touseeq at the bottom */}
            {love && (
              <Typography
                variant="caption"
                sx={{ display: "block", mt: 3, color: "#777" }}
              >
                Built by Touseeq, Programmer
              </Typography>
            )}
          </CardContent>
        </Card>
      </Fade>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-25px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </Box>
  );
};

export default ProposalComponent;
