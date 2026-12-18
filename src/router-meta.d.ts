import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** Área que depende do histórico guardado: exige conta. */
    conta?: boolean
  }
}
