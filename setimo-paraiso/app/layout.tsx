import './styles.css';
import Footer from './footer';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'Sétimo Paraíso | Gastronomia no Janga, Paulista – PE',description:'Conheça o Sétimo Paraíso, explore o cardápio e solicite sua reserva no Janga, Paulista – Pernambuco.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}<Footer/></body></html>}
