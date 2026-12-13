import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-end bg-night-950 px-5 pb-20 pt-32 text-mist sm:px-8">
      <div className="mx-auto w-full max-w-site">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
          404 · Page Not Found
        </p>
        <h1 className="display mt-4 max-w-xl text-[clamp(2.6rem,6vw,4.8rem)]">
          Αυτή η σελίδα δεν βρέθηκε.
        </h1>
        <p className="mt-5 max-w-md text-mist/75">
          Φαίνεται πως η διαδρομή που αναζητάτε δεν είναι διαθέσιμη. Μπορείτε
          να επιστρέψετε στην αρχική και να συνεχίσετε την εξερεύνηση.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center bg-gold px-6 text-sm font-medium text-night-950 transition-colors hover:brightness-110"
          >
            Επιστροφή στην αρχική
          </Link>
          <Link
            href="/epikoinonia"
            className="inline-flex h-12 items-center border border-mist/40 px-6 text-sm font-medium text-mist transition-colors hover:border-mist hover:bg-night-850/70 hover:text-mist"
          >
            Επικοινωνία
          </Link>
        </div>
      </div>
    </section>
  );
}
