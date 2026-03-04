// import { createVuetify } from 'vuetify'
// import * as components from 'vuetify/components'
// import * as directives from 'vuetify/directives'

// export default defineNuxtPlugin((nuxtApp) => {
//   const vuetify = createVuetify({ components, directives })
//   nuxtApp.vueApp.use(vuetify)
// })

// plugins/vuetify.ts
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { md3 } from 'vuetify/blueprints'

const light = {
  dark: false,
  colors: {
    background: '#FFF5FA',
    surface: '#FFFFFF',
    primary: '#FFB6D9',
    secondary: '#FFE4F1',
    accent: '#FFB6D9',
    error: '#FF9A9A',
    info: '#B8E0FA',
    success: '#BBFB9E',
    warning: '#FFD89B',
  },
}
const dark = {
  dark: true,
  colors: {
    background: '#2a1520',
    surface: '#3a2030',
    primary: '#FFB6D9',
    secondary: '#FFE4F1',
    accent: '#FFB6D9',
    error: '#FF9A9A',
    info: '#B8E0FA',
    success: '#BBFB9E',
    warning: '#FFD89B',
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    blueprint: md3,
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
    theme: {
      defaultTheme: 'light',     // 👈 ชื่อให้ตรงกับที่เราจะสลับ
      themes: { light, dark },
    },
  })
  nuxtApp.vueApp.use(vuetify)
})
