/* Persona 3: Equinox · shop clerks' faces (Nov 30 2026; equinox/shop.js "At the counter", art in EQUINOX-ART-TODO section 63).
   Empty until the art exists: no stand-in picture is ever shown (Kat's rule). When a clerk's sheet comes in, cut its six faces
   to assets/femc/equinox/art/clerks/<shop>-<face>.webp (waist-up, the whole figure kept on the canvas) and list them here:
     aohige: ['neutral', 'happy', 'thanks', 'surprised', 'sorry', 'serious']
   Shops: aohige (the pharmacist), bebluev (the clerk), mayoido (the dealer), books (Bookworms; the gift shelf g-shelf uses
   the same faces). Faces used: neutral on arrival, thanks after a buy, happy after a sale or trade and on the way out; a
   missing face falls back to neutral, then to the first listed. */
/* Dec 1 2026 (Kat): Bookworms already has its owners' portraits (Mitsuko and Bunkichi, used in the Bookworms job), so 63D was
   dropped and the counter shows Mitsuko's face from portraits/mitsuko/ (`dir`; only neutral exists, so every face falls back to it). */
window.EQX_CLERKS = {
  aohige: ['neutral', 'happy', 'thanks', 'surprised', 'sorry', 'serious'],
  bebluev: ['neutral', 'happy', 'thanks', 'surprised', 'sorry', 'serious'],
  mayoido: ['neutral', 'happy', 'thanks', 'surprised', 'sorry', 'serious'],
  books: { dir: 'assets/femc/portraits/mitsuko/', faces: ['neutral'] }
};
