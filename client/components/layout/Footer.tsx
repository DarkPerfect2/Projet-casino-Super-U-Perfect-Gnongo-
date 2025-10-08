export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="container py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-extrabold text-lg">Super U Xpress</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Fini la file d'attente. Commandez en ligne, on prépare vos courses.
          </p>
        </div>
        <div>
          <div className="font-semibold">Aide</div>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>Retrait en magasin</li>
            <li>Paiements sécurisés</li>
            <li>Confidentialité</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Paiements</div>
          <div className="mt-3 flex items-center gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/06/MTN_Logo.svg" alt="MTN" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Airtel_logo.svg" alt="Airtel" className="h-6" />
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Super U Xpress
      </div>
    </footer>
  );
}
