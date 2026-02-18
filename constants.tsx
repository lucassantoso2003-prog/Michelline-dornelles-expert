import React from 'react';
import { ShieldCheck, Heart, Sparkles, MessageCircle, CalendarCheck, Stethoscope } from 'lucide-react';

export const EXPERT_DATA = {
  name: "Michelline Dornelles",
  profession: "Dentista | Estética Dental",
  city: "Balneário Camboriú",
  whatsappUrl: "https://api.whatsapp.com/message/TPQLZCFJ2JROM1?autoload=1&app_absent=0&utm_source=ig",
  instagram: "https://www.instagram.com/dra.miche/"
};

export const IMAGES = {
  hero: "https://i.imgur.com/hyeQAZ0.png",
  profile: "https://i.imgur.com/mMmTULI.png",
  authority_highlight: "https://i.imgur.com/sKsGsVg.png", 
  
  // Real Results Gallery
  gallery: [
    "https://i.imgur.com/JgxAu8G.png",
    "https://i.imgur.com/CwjQUuu.png",
    "https://i.imgur.com/wbTmjwE.png",
    "https://i.imgur.com/2YLGKTY.png",
    "https://i.imgur.com/tGZpGOg.png",
    "https://i.imgur.com/OYF6oc2.png",
    "https://i.imgur.com/ctcUhp6.png",
    "https://i.imgur.com/ml37Wd7.png"
  ],

  // Backstage & Details
  backstage: [
    "https://i.imgur.com/eYXNn54.png", // Certificate 1st
    "https://i.imgur.com/TUtKqnB.png", 
    "https://i.imgur.com/jkqK064.png", 
    "https://i.imgur.com/JSclDyz.png"  // Added as requested, replacing the previous last image
  ]
};

export const DIFFERENTIALS = [
  {
    title: "Avaliação Honesta",
    description: "Sem promessas inatingíveis. Analiso seu caso com sinceridade para propor o que realmente funciona para você.",
    icon: <ShieldCheck size={28} />
  },
  {
    title: "Atendimento Humanizado",
    description: "Você não é apenas um número. Entendo seus receios e expectativas para um tratamento confortável.",
    icon: <Heart size={28} />
  },
  {
    title: "Estética Natural",
    description: "Resultados que harmonizam com seu rosto, fugindo do artificial e valorizando sua beleza real.",
    icon: <Sparkles size={28} />
  },
  {
    title: "Clareza Total",
    description: "Explicação detalhada de cada etapa e custo. Nenhuma surpresa no final do tratamento.",
    icon: <MessageCircle size={28} />
  }
];

export const STEPS = [
  {
    title: "Envie um Oi",
    description: "Clique no botão e fale diretamente com minha equipe no WhatsApp.",
    icon: <MessageCircle size={32} />
  },
  {
    title: "Agendamento Fácil",
    description: "Escolha o melhor horário para vir ao consultório em Balneário Camboriú.",
    icon: <CalendarCheck size={32} />
  },
  {
    title: "Avaliação Gratuita",
    description: "Analisamos seu sorriso e montamos um plano ideal para você, sem custos.",
    icon: <Stethoscope size={32} />
  }
];