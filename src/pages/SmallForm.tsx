import React, { useState } from "react";
import { Box, TextField, Button, Typography, MenuItem, FormControlLabel, Checkbox, Paper } from "@mui/material";

interface FormData {
  name: string;
  email: string;
  category: string;
  date: string;
  agree: boolean;
  colors: string[]; // hinzugefügt
}

interface Errors {
  name?: string;
  email?: string;
  agree?: string;
}

const categories = ["Privat", "Geschäftlich", "Sonstiges"];

export default function SmallForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    category: "",
    date: "",
    agree: false,
    colors: [], // initialisieren
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target;
    const { name, value, type } = target;
    if (name === "colors") {
      const selected = Array.from((target as HTMLSelectElement).selectedOptions).map((option) => option.value);
      setFormData((prev) => ({
        ...prev,
        colors: selected,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? (target as HTMLInputElement).checked : value,
      }));
    }
  };
  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name ist erforderlich";
    }
    if (!formData.email.includes("@")) {
      newErrors.email = "Bitte gültige E-Mail angeben";
    }
    if (!formData.agree) {
      newErrors.agree = "Bitte Zustimmung geben";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData(formData);
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: 350,
          mx: "auto",
          mt: 5,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h6">Small Formular</Typography>
        <TextField label="Name" name="name" value={formData.name} onChange={handleChange} fullWidth required error={!!errors.name} helperText={errors.name} />
        <TextField
          label="E-Mail"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          required
          error={!!errors.email}
          helperText={errors.email}
        />
        <select name="colors" multiple value={formData.colors} onChange={handleChange} style={{ minHeight: 80 }}>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
        </select>
        <TextField select label="Kategorie" name="category" value={formData.category} onChange={handleChange} fullWidth>
          {categories.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
        <TextField label="Datum" name="date" type="date" value={formData.date} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        <FormControlLabel control={<Checkbox name="agree" checked={formData.agree} onChange={handleChange} />} label="Ich stimme den Bedingungen zu" />

        {errors.agree && (
          <Typography color="error" variant="caption">
            {errors.agree}
          </Typography>
        )}
        <Button type="submit" variant="contained">
          Absenden
        </Button>
        {submittedData && (
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              <strong>Ihre Angaben:</strong>
            </Typography>
            <Typography data-testid="result-name">Name: {submittedData.name}</Typography>
            <Typography data-testid="result-email">E-Mail: {submittedData.email}</Typography>
            <Typography data-testid="result-category">Kategorie: {submittedData.category || "-"}</Typography>
            <Typography data-testid="result-date">Datum: {submittedData.date || "-"}</Typography>
            <Typography data-testid="result-colors">Farben: {submittedData.colors?.join(", ") || "-"}</Typography>
            <Typography data-testid="result-agree">Zustimmung: {submittedData.agree ? "Ja" : "Nein"}</Typography>
          </Paper>
        )}
      </Box>
    </>
  );
}
