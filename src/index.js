// Design Tokens
export * from './tokens/index.js'

// Elements (Atomics / Primitives)
export * from './elements/index.js'

// UI (Molecules / Overlays & Feedback)
export * from './ui/index.js'

// Components (Organisms / Composite)
export * from './components/index.js'

// Vue Plugin Installer (optional: app.use(KanataUI))
import * as elements from './elements/index.js'
import * as ui from './ui/index.js'
import * as components from './components/index.js'

export const KanataUI = {
  install(app) {
    const allComponents = { ...elements, ...ui, ...components }
    for (const [name, component] of Object.entries(allComponents)) {
      app.component(name, component)
    }
  }
}

export default KanataUI
