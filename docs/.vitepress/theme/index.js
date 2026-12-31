// .vitepress/theme/index.js
import DefaultTheme from 'vitepress/theme';
import { onMounted, watch, nextTick } from 'vue';
import { useData, useRoute } from 'vitepress';
import mediumZoom from 'medium-zoom';

import './style.css';
import './custom-styles.css';


export default {
  ...DefaultTheme,

  setup() {
    const route = useRoute();
    const { isDark } = useData();
    const initZoom = () => {
      mediumZoom('[data-zoomable]', { background: 'var(--vp-c-bg)' }); 
      // mediumZoom('.main img', { background: 'var(--vp-c-bg)' });
    };

    const renderMermaid = async () => {
      await nextTick();
      const diagrams = document.querySelectorAll('.mermaid[data-mermaid-source]');
      if (diagrams.length === 0) return;
      const { default: mermaid } = await import('mermaid');

      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: isDark.value ? 'dark' : 'default'
      });

      diagrams.forEach((diagram) => {
        diagram.removeAttribute('data-processed');
        diagram.textContent = diagram.dataset.mermaidSource;
      });

      await mermaid.run({ nodes: diagrams });
    };

    onMounted(() => {
      initZoom();
      renderMermaid();
    });
    watch(
      () => route.path,
      () => nextTick(() => {
        initZoom();
        renderMermaid();
      })
    );
    watch(isDark, renderMermaid);
  },
};
