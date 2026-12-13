import { useLayoutEffect, useRef } from 'react'
import { createBrowserRouter, createRoutesFromElements, Navigate, Outlet, Route, RouterProvider, useLocation } from 'react-router'
import { AppLayout, AuthScreen, NotFoundScreen } from './app/Access'
import { BookDetailsScreen } from './app/BookDetails'
import { ExploreScreen } from './app/Browse'
import { CollectionScreen, LibraryScreen } from './app/Library'
import { ProfileScreen } from './app/Profile'
import { PrototypeProvider } from './app/state'

function RouteFocus() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useLayoutEffect(() => {
    const heading = document.querySelector('main h1')
    if (heading) document.title = heading.textContent + ' | BookNook'
    if (previous.current !== pathname && !document.querySelector('dialog[open]')) {
      document.querySelector<HTMLElement>('main')?.focus()
    }
    previous.current = pathname
  }, [pathname])
  return null
}

// Data routing lets the review editor pause browser Back/Forward while a draft is open.
const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<PrototypeProvider><Outlet /><RouteFocus /></PrototypeProvider>}>
    <Route path="/login" element={<AuthScreen key="login" />} />
    <Route path="/register" element={<AuthScreen key="register" register />} />
    <Route element={<AppLayout />}>
      <Route index element={<Navigate to="/explore" replace />} />
      <Route path="/explore" element={<ExploreScreen />} />
      <Route path="/books/:bookId" element={<BookDetailsScreen />} />
      <Route path="/library" element={<LibraryScreen />} />
      <Route path="/library/collections/:collectionId" element={<CollectionScreen />} />
      <Route path="/profile" element={<ProfileScreen />} />
      <Route path="/profile/:userId" element={<ProfileScreen />} />
      <Route path="*" element={<NotFoundScreen />} />
    </Route>
  </Route>
))

export default function App() {
  return <RouterProvider router={router} />
}
