'use client'
import { DesignSystemProvider as Provider } from '@demo/design-system'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import Link from 'next/link'

/** Wires the MUI design system into Next: SSR style cache, CSS layers, next/link. */
export default function DesignSystemProvider({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <Provider linkComponent={Link}>{children}</Provider>
    </AppRouterCacheProvider>
  )
}
