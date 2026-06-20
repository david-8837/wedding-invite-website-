import { motion } from "motion/react";
import { Gift } from "lucide-react";

export function Gifts() {
  return (
    <section className="relative bg-cream text-ink pb-2">
      <div className="mx-auto max-w-2xl px-6 pt-12 pb-24 text-center sm:pt-20 sm:pb-32">
        <h2 className="text-5xl sm:text-6xl text-balance text-burgundy" style={{ fontFamily: "Great Vibes, cursive" }}>
          Honeymoon Fund
        </h2>
        <div className="gold-divider mx-auto mt-4 w-32" />
        
        <p
          className="mx-auto mt-8 max-w-lg text-lg leading-[1.5] text-ink/85 sm:text-xl text-balance"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Your presence and blessings are the greatest gifts we could ever ask for. Should you wish to honor us with a gift, a contribution towards our future together would be deeply appreciated.
        </p>

        {/* Bank Details Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-12 max-w-sm overflow-hidden rounded-md border border-gold/40 bg-ivory shadow-xl sm:max-w-md"
        >
          {/* Top banner */}
          <div className="bg-gradient-to-r from-wine to-burgundy p-6 text-ivory flex flex-col items-center justify-center">
            <Gift className="w-8 h-8 mb-3 text-gold opacity-90" strokeWidth={1.5} />
            <h3 className="text-2xl tracking-[0.1em]" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              Our Future Fund
            </h3>
          </div>

          {/* Details */}
          <div className="p-8 pb-10 text-center bg-ivory flex flex-col items-center">
            <p className="text-sm tracking-[0.2em] uppercase text-ink/60 mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
              Scan to Send Blessings
            </p>
            
            <div className="relative p-2 border-2 border-gold/30 rounded-lg bg-white shadow-sm">
              {/* Using a real QR code API to generate a placeholder UPI/Payment QR */}
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=your-upi-id@bank&pn=David%20and%20Neha&cu=INR" 
                alt="Payment QR Code"
                className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
              />
            </div>
            
            <p className="mt-6 text-ink/80" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              Google Pay • PhonePe • Paytm • UPI
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
