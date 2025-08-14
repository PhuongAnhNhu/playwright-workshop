import React, { useState } from "react";

import { Box, Card, CardContent, CardHeader, CardMedia, Typography, TextField, Button, Stack, Divider } from "@mui/material";

interface Speise {
  id: number;

  name: string;

  beschreibung: string;

  bild: string;
}

const speisen: Speise[] = [
  {
    id: 1,
    name: "Spaghetti Bolognese",
    beschreibung: "Klassische italienische Pasta",
    bild: "https://img.chefkoch-cdn.de/rezepte/393031127655461/bilder/1585337/crop-360x240/spaghetti-bolognese.jpg",
  },
  {
    id: 2,
    name: "Vietnamesisches Bún Chả",
    beschreibung: "Gegrilltes Schweinefleisch mit Reisnudeln und frischen Kräutern.",
    bild: "https://preview.redd.it/bun-cha-hanoi-v0-3wk2jq1trj9e1.jpeg?auto=webp&s=c51bf3138d3a85e782a8188c64635c42be36f8ca",
  },
];

export default function SpeisenFeedback() {
  const [feedbacks, setFeedbacks] = useState<Record<number, string[]>>({});
  const [inputValues, setInputValues] = useState<Record<number, string>>({});
  const handleInputChange = (id: number, value: string) => {
    setInputValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (id: number) => {
    const text = inputValues[id]?.trim();
    if (!text) return;
    setFeedbacks((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), text],
    }));
    setInputValues((prev) => ({ ...prev, [id]: "" }));
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
      <Typography variant="h3" gutterBottom>
        Speisen & Feedback
      </Typography>
      <Stack spacing={4}>
        {speisen.map((speise) => (
          <Card key={speise.id} elevation={3}>
            <CardMedia component="img" height="200" image={speise.bild} alt={speise.name} />
            <CardHeader title={speise.name} />
            <CardContent>
              <Typography>
                {speise.beschreibung}{" "}
                <Box sx={{ mt: 2 }}>
                  <TextField
                    label="Dein Feedback"
                    multiline
                    fullWidth
                    value={inputValues[speise.id] || ""}
                    onChange={(e) => handleInputChange(speise.id, e.target.value)}
                  />
                  <Button sx={{ mt: 1 }} variant="contained" onClick={() => handleSubmit(speise.id)}>
                    Absenden
                  </Button>
                </Box>
              </Typography>

              {feedbacks[speise.id]?.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Divider sx={{ mb: 1 }} />
                  <Typography variant="subtitle2" gutterBottom>
                    Feedbacks:
                  </Typography>
                  <Stack spacing={1}>
                    {feedbacks[speise.id].map((fb, idx) => (
                      <Typography key={idx} variant="body2">
                        – {fb}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
