import { Plus_Jakarta_Sans } from 'next/font/google'
import '../styles/globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={plusJakartaSans.className}>
      <Component {...pageProps} />
    </div>
  )
}
