import React from 'react';
import { createBrowserRouter } from 'react-router';
import { App } from '@/App';
import { Home } from '@/pages/Home';
import { Projects } from '@/pages/Projects';
import { Skills } from '@/pages/Skills';
import { Contact } from '@/pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects', element: <Projects /> },
      { path: 'skills', element: <Skills /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);
