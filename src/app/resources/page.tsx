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
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ApiIcon from '@mui/icons-material/Api';
import SecurityIcon from '@mui/icons-material/Security';
import GavelIcon from '@mui/icons-material/Gavel';
import HubIcon from '@mui/icons-material/Hub';
import PolicyIcon from '@mui/icons-material/Policy';

// Import the reusable component for the AI model details
import SafetyModelDetails from '@/components/SafetyModelDetails'; 

// Define the structure for resource cards
interface ResourceItem {
  icon: typeof ApiIcon; // Changed to use a common icon type to simplify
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

      {/* --- Section 1: AI Safety Model Deep Dive (REPLACED WITH COMPONENT) --- 
        The core content has been moved to SafetyModelDetails.tsx
        We only show a brief intro and link to the dedicated page.
      */}
      <Box sx={{ mt: 6, p: 4, bgcolor: 'primary.light', borderRadius: 2 }}>
        <Typography variant="h4" component="h2" fontWeight={700} color="primary.dark" sx={{ mb: 2 }}>
            The SAFE-NET AI Model
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Get the complete, step-by-step breakdown of the AI model, including the risk dimensions, our **OpenRouter** LLM strategy, and the scoring logic (0.0 - 10.0) we use for content classification.
        </Typography>
        <Button 
          variant="contained" 
          href="/safety-model"
        >
          View Full AI Model Deep Dive
        </Button>
      </Box>

      <Divider sx={{ my: 8 }} />

      {/* --- Section 2: Documentation & Compliance Cards (Original Content) --- */}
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
      
      {/* --- Section 3: Data Integrity Commitment (Original Content) --- */}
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
