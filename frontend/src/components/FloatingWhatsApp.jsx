const FloatingWhatsApp = () => {
  const phoneNumber = '919999999999'
  const message =
    'Hello FabriConvert, I would like to enquire about yarn to fabric conversion.'

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-black max-sm:right-4 max-sm:bottom-4 max-sm:px-4 max-sm:py-3 max-sm:text-xs"
    >
      <span className="flex h-3 w-3 rounded-full bg-green-500" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  )
}

export default FloatingWhatsApp