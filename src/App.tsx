import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout, AuthScreen, NotFoundScreen } from './app/Access'
import { BookDetailsScreen } from './app/BookDetails'
import { ExploreScreen } from './app/Browse'
import { CollectionScreen, LibraryScreen } from './app/Library'
import { ProfileScreen } from './app/Profile'
import { PrototypeProvider } from './app/state'

export default function App() {
  return (
    <BrowserRouter>
      <PrototypeProvider>
        <Routes>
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
        </Routes>
      </PrototypeProvider>
    </BrowserRouter>
  )
}
