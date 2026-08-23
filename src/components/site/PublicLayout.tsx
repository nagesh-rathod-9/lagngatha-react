import { Outlet } from 'react-router-dom'
import '../../styles/site.css'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppFloat } from './WhatsAppFloat'
import { useSectionStorage } from '../../hooks/useSectionStorage'
import { contactDefaults, footerGalleryDefaults } from '../../data/siteContent'
import type { ContactData } from '../../data/siteContent'

export function PublicLayout() {
  const contact = useSectionStorage<ContactData>('contact_section_data', 'contact-section-updated', contactDefaults)

  return (
    <div className="lagngatha-site">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer contact={contact} galleryImages={footerGalleryDefaults} />
      <WhatsAppFloat whatsappUrl={contact.whatsappUrl} />
    </div>
  )
}

export default PublicLayout