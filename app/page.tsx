// Server component that redirects `/` to `/pulse`
import { redirect } from 'next/navigation'

export default function Home() {
  redirect('/pulse')
}
