/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  description: string;
  imageUrl: string;
  galleryUrls?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "elysian-residence",
    title: "Elysian Residence",
    category: "Residential Architecture",
    year: "2023",
    location: "Stockholm, Sweden",
    description: "A masterclass in Scandinavian minimalism, where negative space is as important as the sculptural furniture pieces it contains. The residence focuses on natural light and raw material honesty.",
    imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687256-4c31278ee2b2?q=80&w=2070&auto=format&fit=crop"
    ]
  },
  {
    id: "mono-loft",
    title: "Mono Loft",
    category: "Interior Curation",
    year: "2024",
    location: "New York, USA",
    description: "An industrial shell transformed into a warm, monochromatic sanctuary. Custom oak joinery defines the space, creating a sense of rhythm and flow in an open-plan environment.",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1618221195655-1f95a4521473?q=80&w=2000&auto=format&fit=crop"
    ]
  },
  {
    id: "umbra-atrium",
    title: "Umbra Atrium",
    category: "Commercial Concept",
    year: "2022",
    location: "Tokyo, Japan",
    description: "Exploring the boundary between shadow and light, the Umbra Atrium uses charcoal stone and dramatic spotlighting to create an atmosphere of quiet introspection for a high-end fashion house.",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: "vessel-house",
    title: "Vessel House",
    category: "Bespoke Design",
    year: "2024",
    location: "Copenhagen, Denmark",
    description: "A coastal home designed as a series of interconnected volumes. Each room acts as a vessel for light, capturing the changing moods of the North Sea.",
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
  }
];
