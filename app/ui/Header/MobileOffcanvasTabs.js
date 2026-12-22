'use client';

import { useEffect } from 'react';

export default function MobileOffcanvasTabs() {
  useEffect(() => {
    const offcanvas = document.getElementById('offcanvasNavbar');
    if (!offcanvas) return;

    const initMobileMenuInteractions = () => {
      const bootstrap = require('bootstrap');
      const Tab = bootstrap.Tab;
      const Collapse = bootstrap.Collapse;
      if (!Tab || !Collapse) return;

      offcanvas.querySelectorAll('[data-bs-toggle="tab"][data-bs-target]').forEach((trigger) => {
        Tab.getOrCreateInstance(trigger);
      });

      offcanvas.querySelectorAll('.accordion-collapse').forEach((collapseEl) => {
        Collapse.getOrCreateInstance(collapseEl, { toggle: false });
      });
    };

    offcanvas.addEventListener('shown.bs.offcanvas', initMobileMenuInteractions);
    offcanvas.addEventListener('shown.bs.tab', initMobileMenuInteractions);
    initMobileMenuInteractions();

    return () => {
      offcanvas.removeEventListener('shown.bs.offcanvas', initMobileMenuInteractions);
      offcanvas.removeEventListener('shown.bs.tab', initMobileMenuInteractions);
    };
  }, []);

  return null;
}