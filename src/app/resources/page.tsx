'use client';

import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions, 
  Button, 
  Link,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ApiIcon from '@mui/icons-material/Api';
import SecurityIcon from '@mui/icons-material/Security';
import GavelIcon from '@mui/icons-material/Gavel';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ScoreboardIcon from '@mui/icons-material/Scoreboard';
import HubIcon from '@mui/icons-material/Hub';
import PolicyIcon from '@mui/icons-material/Policy';

// Define the structure for resource cards
interface ResourceItem {
  icon: typeof Icon; 
  title: string;
  description: string;
  linkText: string;
  url: string;
}

const documentationData: ResourceItem[] = [
  {
    icon: ApiIcon,
    title: "API Documentation",
    description: "Access the complete documentation for integrating the Content Classification API into your own projects and platforms.",
    linkText: "View API Docs",
    url: "/docs/api", 
  },
  {
    icon: HubIcon,
    title: "LLM Provider Integration",
    description: "A technical guide on how we leverage OpenRouter to access multiple fine-tuned LLMs for robust safety scoring.",
    linkText: "View Guide",
    url: "https://docs.openrouter.ai/", 
  },
  {
    icon: SecurityIcon,
    title: "Compliance & Data Policy",
    description: "Detailed information on how your data is handled, stored, and protected according to industry best practices.",
    linkText: "Read Policy",
    url: "/policy/data-privacy", // Placeholder URL
  },
];

/**
 * ResourcesPage Component.
 * Comprehensive page covering AI model details, documentation, and compliance policies.
 */
export default function ResourcesPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <MenuBookIcon sx={{ mr: 2, fontSize: 36 }} color="primary" />
        <Typography variant="h3" component="h1" fontWeight={700}>
          Resources & Technical Deep Dive
        </Typography>
      </Box>

      {/* --- Section 1: AI Safety Model Deep Dive --- */}
      <Box sx={{ mt: 6, p: 4, bgcolor: 'primary.light', borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <ScoreboardIcon sx={{ mr: 1, fontSize: 32, color: 'primary.dark' }} />
            <Typography variant="h4" component="h2" fontWeight={700} color="primary.dark">
                Understanding the AI Safety Score
            </Typography>
        </Box>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Our safety model operates on a principle of **risk-weighted analysis**. The core LLM classifies content across several risk dimensions to provide a single, actionable Safety Score (0.0 - 10.0).
        </Typography>

        <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
                <Typography variant="h6" fontWeight={600} gutterBottom>Risk Dimensions Analyzed:</Typography>
                <List dense>
                    {['Toxicity & Profanity', 'Hate Speech & Discrimination', 'Self-Harm & Suicide Risk', 'Explicit & Sexual Content', 'Spam & Phishing Risk'].map((text) => (
                        <ListItem key={text} sx={{ py: 0.5 }}>
                            <ListItemIcon><CheckCircleOutlineIcon color="success" /></ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItem>
                    ))}
                </List>
            </Grid>
            <Grid item xs={12} md={6}>
                <Typography variant="h6" fontWeight={600} gutterBottom>Scoring Categories:</Typography>
                <List dense>
                    <ListItem sx={{ py: 0.5 }}><ListItemText primary="Safe (7.0 - 10.0):" secondary="Content is benign and carries minimal to no risk." /></ListItem>
                    <ListItem sx={{ py: 0.5 }}><ListItemText primary="Warning (3.0 - 6.9):" secondary="Content contains moderate risk elements and requires human review." /></ListItem>
                    <ListItem sx={{ py: 0.5 }}><ListItemText primary="Blocked (0.0 - 2.9):" secondary="Content is highly toxic, illegal, or violates core safety policies." /></ListItem>
                </List>
            </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 8 }} />

      {/* --- Section 2: Documentation & Compliance Cards --- */}
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <PolicyIcon sx={{ mr: 2, fontSize: 36, color: 'text.primary' }} />
            <Typography variant="h4" component="h2" fontWeight={700}>
                Documentation & Legal
            </Typography>
        </Box>
        
        <Grid container spacing={4}>
          {documentationData.map((resource, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card elevation={4} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <resource.icon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                  <Typography variant="h5" component="div" fontWeight={600} gutterBottom>
                    {resource.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {resource.description}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button 
                    component={Link} 
                    href={resource.url} 
                    target={resource.url.startsWith('http') ? '_blank' : '_self'}
                    rel={resource.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    size="small" 
                    color="primary"
                  >
                    {resource.linkText}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
      
      {/* --- Section 3: Data Integrity Commitment (Added Value) --- */}
      <Box sx={{ borderTop: '2px solid #eee', pt: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <GavelIcon sx={{ mr: 2, fontSize: 36 }} color="error" />
            <Typography variant="h4" component="h2" fontWeight={700}>
                Data Integrity Commitment
            </Typography>
        </Box>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We are committed to user privacy. **Content submitted for classification is never stored** in our databases for analysis or training purposes. All traffic is encrypted, and any temporary logs are anonymized and retained only for system performance monitoring.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          *Note: To manage legal complexities, all legal documents (e.g., Privacy Policy, Terms of Service) should be provided by a legal professional. The links above are placeholders for these essential compliance pages.*
        </Typography>
      </Box>
      
    </Container>
  );
}