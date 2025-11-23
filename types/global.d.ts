// Temporary global type declarations to reduce editor/TS noise before deps are installed
declare module 'lucide-react' {
  import * as React from 'react'
  export const ChevronDown: React.ComponentType<any>
  export const ChevronUp: React.ComponentType<any>
  export const Zap: React.ComponentType<any>
  export const TrendingUp: React.ComponentType<any>
  export const TrendingDown: React.ComponentType<any>
  export const AlertCircle: React.ComponentType<any>
  export const ExternalLink: React.ComponentType<any>
  export const Info: React.ComponentType<any>
  export const Filter: React.ComponentType<any>
  export const Search: React.ComponentType<any>
  export const Settings: React.ComponentType<any>
  const _default: { [key: string]: React.ComponentType<any> }
  export default _default
}

// Allow any JSX intrinsic elements to avoid errors when React typings are not installed yet.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
  }
}

export {}
