/* eslint-disable react-hooks/purity */
import { useState, useRef } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Fade,
} from "@mui/material";
import Confetti from "react-confetti";
import loveAudio from "../public/love.mp3"; // place love.mp3 inside src folder

const ProposalComponent = () => {
  const [step, setStep] = useState(0);
  const [love, setLove] = useState(false);
  const audioRef = useRef(new Audio(loveAudio));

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
        "Hi Saba, this little world was built by Touseeq, just to remind you how special you are to me. Happy Valentine’s Day! 💕",
      button: "Continue 💖",
    },
    {
      title: "From Touseeq’s Heart 🥹",
      description:
        "I love you, my begum. You are my peace, my strength, and my happiness. Happy Valentine’s Day! 🌹",
      button: "Read More ❤️",
    },
    {
      title: "Forever Promise 🌹",
      description:
        "Saba, no matter what life brings, I promise to stand by you, love you, and choose you every single day. Happy Valentine’s Day, my love! 💌",
      button: "One Last Thing 💘",
    },
    {
      title: "Always & Forever 💍",
      description:
        "Saba, thank you for being my wife, my partner, and my best friend. Yours always — Touseeq ❤️ Happy Valentine’s Day! 💝",
      button: "I Love You 💖",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top left, #ff9a9e 0%, #ffdde1 100%)",
        position: "relative",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        px: 2,
      }}
    >
      {love && <Confetti recycle={false} numberOfPieces={400} />}

      {[...Array(25)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: { xs: `${10 + Math.random() * 10}px`, sm: `${12 + Math.random() * 18}px` },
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
            width: { xs: "90vw", sm: 440 },
            textAlign: "center",
            borderRadius: 5,
            boxShadow: 25,
            p: { xs: 2, sm: 3 },
            zIndex: 2,
            background:
              "linear-gradient(to bottom right, rgba(255,255,255,0.95), rgba(255,228,230,0.85))",
          }}
        >
          <CardContent>
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "#e91e63", fontSize: { xs: "1.2rem", sm: "1.8rem" } }}
            >
              {love ? "Touseeq ❤️ Saba" : steps[step].title}
            </Typography>

            {/* Text Description */}
            <Typography
              sx={{
                mb: 4,
                fontSize: { xs: "0.85rem", sm: "1rem" },
                lineHeight: 1.5,
              }}
            >
              {love
                ? "Saba, you are my today, my tomorrow, and my forever. I love you endlessly. — Touseeq ❤️ Happy Valentine’s Day! 💝"
                : steps[step].description}
            </Typography>

            {/* Restart Button for Love View */}
            {love && (
              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  setStep(0);
                  setLove(false);
                  audioRef.current.pause();
                  audioRef.current.currentTime = 0;
                }}
                sx={{
                  color: "#e91e63",
                  borderColor: "#e91e63",
                  fontWeight: "bold",
                  borderRadius: 3,
                  px: 3,
                  mb: 2,
                  "&:hover": {
                    backgroundColor: "#ffe4ec",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Start Again 🔄
              </Button>
            )}

            {/* Buttons container (Back & Next) */}
            {!love && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mt: 2,
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                {step > 0 && (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => setStep(step - 1)}
                    sx={{
                      color: "#e91e63",
                      borderColor: "#e91e63",
                      fontWeight: "bold",
                      borderRadius: 3,
                       px: { xs: 3, sm: 4 },
                        py: 1.5,
                    flexGrow: { xs: 1, sm: 0 },
                      "&:hover": {
                        backgroundColor: "#ffe4ec",
                        transform: "scale(1.05)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Back 🔙
                  </Button>
                )}

                <Button
                  variant="contained"
                  size="large"
                  onClick={() => {
                    if (step === 0) startMusic();
                    if (step === steps.length - 1) setLove(true);
                    else setStep(step + 1);
                  }}
                  sx={{
                    backgroundColor:
                      step === steps.length - 1 ? "#4caf50" : "#e91e63",
                    color: "#fff",
                    fontWeight: "bold",
                    borderRadius: 3,
                    px: { xs: 3, sm: 4 },
                    py: 1.5,
                    flexGrow: { xs: 1, sm: 0 },
                    "&:hover": {
                      backgroundColor:
                        step === steps.length - 1 ? "#388e3c" : "#d81b60",
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  {steps[step].button}
                </Button>
              </Box>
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
