// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],

  app: {
    head: {
      title: 'Anjishnu Srivastava — Full-Stack & Machine Learning Developer',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=5' },
        {
          name: 'description',
          content: 'Portfolio of Anjishnu Srivastava: full-stack and machine learning projects in sign-language translation, credit risk and invoice processing.'
        },
        { name: 'theme-color', content: '#000000' },
        { property: 'og:title', content: 'Anjishnu Srivastava — Full-Stack & Machine Learning Developer' },
        {
          property: 'og:description',
          content: 'Full-stack and machine learning projects in sign-language translation, credit risk and invoice processing.'
        },
        { property: 'og:type', content: 'website' }
      ],
      script: [
        // Runs before first paint so returning visitors never see the boot screen flash
        { innerHTML: "try{if(sessionStorage.getItem('drift-entered')==='1')document.documentElement.classList.add('drift-entered')}catch(e){}" }
      ],
      noscript: [
        { innerHTML: '<style>.the-preloader{display:none!important}</style>' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap' },
        { rel: 'preload', as: 'image', href: '/images/hero-protagonist.jpg' },
        { rel: 'preload', as: 'image', href: '/images/bg-lavender-sky.jpg' }
      ]
    }
  },

  css: [
    '~/assets/css/reset.css',
    '~/assets/css/tokens.css',
    '~/assets/css/typography.css',
    '~/assets/css/utilities.css'
  ],

  build: {
    transpile: ['three', 'gsap', 'lenis']
  },

  typescript: {
    strict: true
  }
})
