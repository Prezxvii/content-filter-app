'use client';

import * as React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Divider, 
  Chip,
  useTheme
} from '@mui/material';
// Ensure Variants is imported for strong typing
import { motion, useInView, Variants } from 'framer-motion'; 

// --- ICONS (Assuming you have these defined or imported) ---
import SettingsInputComponentIcon from '@mui/icons-material/SettingsInputComponent';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import ScoreboardIcon from '@mui/icons-material/Scoreboard';
import ShieldIcon from '@mui/icons-material/Shield';

// --- 1. Step Data ---
interface StepItem {
  number: number;
  title: string;
  description: string;
  icon: typeof SettingsInputComponentIcon;
}

const steps: StepItem[] = [
  {
    number: 1,
    title: 'Input & Tokenization',
    description: 'The user\'s content (text or URL) is sanitized and broken down into tokens suitable for LLM processing.',
    icon: SettingsInputComponentIcon,
  },
  {
    number: 2,
    title: 'LLM Multi-Model Analysis',
    description: 'We query specialized LLMs (via OpenRouter) to evaluate content against multiple safety and risk dimensions.',
    icon: ModelTrainingIcon,
  },
  {
    number: 3,
    title: 'Composite Risk Scoring (0.0 - 10.0)',
    description: 'The system generates a composite safety score based on a weighted average of model outputs.',
    icon: ScoreboardIcon,
  },
  {
    number: 4,
    title: 'Final Classification',
    description: 'The content is assigned a final category: Safe, Warning, or Blocked, and the score is returned to the user.',
    icon: ShieldIcon,
  },
];

// --- 2. Framer Motion Variants (FIXED: type is correctly set to literal "spring") ---
const stepVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring", // MUST BE A LITERAL STRING "spring", not just type: string
      stiffness: 100, 
      damping: 15 
    } 
  },
};

// Create a motion version of the Grid component
const MotionGrid = motion(Grid);

/**
 * HowItWorksSection Component
 * Uses intersection observer (via useInView) and Framer Motion for scroll animation.
 */
const HowItWorksSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const theme = useTheme();

  return (
    <Container maxWidth="lg" sx={{ py: 8 }} ref={ref}>
      <Typography 
        variant="h4" 
        component="h2" 
        fontWeight={700} 
        textAlign="center" 
        sx={{ mb: 6 }}
      >
        How SAFE-NET Works: Our Four-Step Classification Process
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {steps.map((step, index) => (
          // Use MotionGrid and the modern MUI syntax (no 'item' prop, explicit sizes)
          <MotionGrid 
            key={index}
            // Use the size prop for type-safety with custom motion components
            size={{ xs: 12, sm: 6, md: 3 }} 
            variants={stepVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: index * 0.15 }} // Stagger the animation
          >
            <Card elevation={4} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Chip 
                  label={`Step ${step.number}`} 
                  color="primary" 
                  size="small" 
                  sx={{ mb: 2, fontWeight: 700 }}
                />
                <step.icon sx={{ fontSize: 50, color: theme.palette.secondary.main, mb: 2 }} />
                <Typography variant="h6" component="h3" fontWeight={700} gutterBottom>
                  {step.title}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  {step.description}
                </Typography>
              </CardContent>
            </Card>
          </MotionGrid>
        ))}
      </Grid>
      
      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h5" component="p" color="text.primary" sx={{ mb: 2 }}>
          Want to see the technical details?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Visit the full <a href="/safety-model" style={{ color: theme.palette.primary.main, textDecoration: 'none' }}>Safety Model Deep Dive</a> page.
        </Typography>
      </Box>
    </Container>
  );
};

export default HowItWorksSection;
