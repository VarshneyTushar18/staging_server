'use client';

import { useEffect } from 'react';

export default function MobileOffcanvasTabs() {
  useEffect(() => {
    const offcanvas = document.getElementById('offcanvasNavbar');
    if (!offcanvas) return;

    const syncTriggersForPanel = (panel, isOpen) => {
      if (!panel?.id) return;
      const escapedId =
        typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(panel.id) : panel.id;
      offcanvas
        .querySelectorAll(`[data-bs-target="#${escapedId}"]`)
        .forEach((trigger) => {
          trigger.classList.toggle('collapsed', !isOpen);
          trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    };

    const setPanelOpen = (panel, open) => {
      panel.classList.remove('collapsing');
      panel.style.height = '';
      panel.classList.toggle('show', open);
      syncTriggersForPanel(panel, open);
    };

    const closeSiblingPanels = (panel) => {
      const parentSelector = panel.getAttribute('data-bs-parent');
      if (!parentSelector) return;

      const parent = offcanvas.querySelector(parentSelector);
      if (!parent) return;

      parent.querySelectorAll('.accordion-collapse.show').forEach((openPanel) => {
        if (openPanel !== panel) {
          setPanelOpen(openPanel, false);
        }
      });
    };

    const togglePanel = (panel) => {
      const isOpen = panel.classList.contains('show');
      if (isOpen) {
        setPanelOpen(panel, false);
        return;
      }
      closeSiblingPanels(panel);
      setPanelOpen(panel, true);
    };

    const prepareCollapseStructure = () => {
      let listIndex = 0;

      offcanvas.querySelectorAll('.accordion__item__megamenu > .accordion-collapse').forEach((panel) => {
        const list = panel.closest('ul');
        if (!list) return;
        if (!list.id) {
          list.id = `mobileMegaList${listIndex}`;
          listIndex += 1;
        }
        panel.setAttribute('data-bs-parent', `#${list.id}`);
      });

      offcanvas.querySelectorAll('a.accordion-button[data-bs-target]').forEach((link) => {
        const pageHref = link.getAttribute('href');
        if (pageHref && pageHref !== '#' && !pageHref.startsWith('#!')) {
          if (!link.dataset.pageHref) {
            link.dataset.pageHref = pageHref;
          }
          link.setAttribute('href', '#');
        }
      });

      offcanvas
        .querySelectorAll('[data-bs-toggle="collapse"][data-bs-target]')
        .forEach((trigger) => {
          trigger.removeAttribute('data-bs-toggle');
          trigger.setAttribute('data-mobile-menu-collapse', 'true');
        });

      const Tab = window.bootstrap?.Tab;
      if (Tab) {
        offcanvas.querySelectorAll('[data-bs-toggle="tab"][data-bs-target]').forEach((tabTrigger) => {
          Tab.getOrCreateInstance(tabTrigger);
        });
      }
    };

    const resetPanelsToCollapsed = () => {
      offcanvas.querySelectorAll('.accordion-collapse.show').forEach((panel) => {
        setPanelOpen(panel, false);
      });
    };

    const onOffcanvasClick = (event) => {
      const trigger = event.target.closest('[data-mobile-menu-collapse][data-bs-target]');
      if (!trigger || !offcanvas.contains(trigger)) return;

      const targetSelector = trigger.getAttribute('data-bs-target');
      if (!targetSelector?.startsWith('#')) return;

      const panel = offcanvas.querySelector(targetSelector);
      if (!panel) return;

      event.preventDefault();
      event.stopPropagation();

      togglePanel(panel);
    };

    prepareCollapseStructure();

    offcanvas.addEventListener('click', onOffcanvasClick);
    offcanvas.addEventListener('shown.bs.offcanvas', prepareCollapseStructure);
    offcanvas.addEventListener('shown.bs.tab', prepareCollapseStructure);
    offcanvas.addEventListener('hidden.bs.offcanvas', resetPanelsToCollapsed);

    return () => {
      offcanvas.removeEventListener('click', onOffcanvasClick);
      offcanvas.removeEventListener('shown.bs.offcanvas', prepareCollapseStructure);
      offcanvas.removeEventListener('shown.bs.tab', prepareCollapseStructure);
      offcanvas.removeEventListener('hidden.bs.offcanvas', resetPanelsToCollapsed);
    };
  }, []);

  return null;
}