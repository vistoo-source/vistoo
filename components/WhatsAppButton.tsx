import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/351962537808"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Vistoo no WhatsApp"
    >
      <WhatsAppIcon size={24} />
      <span className="whatsapp-float__label">WhatsApp</span>
    </a>
  );
}
