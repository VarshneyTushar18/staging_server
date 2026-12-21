'use client';

import { useEffect } from 'react';

export default function MobileOffcanvasTabs() {
  useEffect(() => {
    const offcanvas = document.getElementById('offcanvasNavbar');
    if (!offcanvas) return;

    const initMobileMenuTabs = () => {
      const bootstrap = require('bootstrap');
      const Tab = bootstrap.Tab;
      if (!Tab) return;

      offcanvas.querySelectorAll('[data-bs-toggle="tab"][data-bs-target]').forEach((trigger) => {
        Tab.getOrCreateInstance(trigger);
      });
    };

    offcanvas.addEventListener('shown.bs.offcanvas', initMobileMenuTabs);
    initMobileMenuTabs();

    return () => {
      offcanvas.removeEventListener('shown.bs.offcanvas', initMobileMenuTabs);
    };
  }, []);

  return null;
}