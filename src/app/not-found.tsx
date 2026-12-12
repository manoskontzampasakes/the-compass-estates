import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-end bg-charcoal px-5 pb-20 pt-32 text-ivory sm:px-8">
      <div className="mx-auto w-full max-w-site">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
          404 · Page Not Found
        </p>
        <h1 className="display mt-4 max-w-xl text-[clamp(2.6rem,6vw,4.8rem)]">
          Αυτή η σελίδα δεν βρέθηκε.
        </h1>
        <p className="mt-5 max-w-md text-ivory/75">
          Φαίνεται πως η διαδρομή που αναζητάτε δεν είναι διαθέσιμη. Μπορείτε
          να επιστρέψετε στην αρχική και να συνεχίσετε την εξερεύνηση.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center bg-bronze px-6 text-sm font-medium text-charcoal transition-colors hover:bg-ivory"
          >
            Επιστροφή στην αρχική
          </Link>
          <Link
            href="/epikoinonia"
            className="inline-flex h-12 items-center border border-ivory/40 px-6 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
          >
            Επικοινωνία
          </Link>
        </div>
      </div>
    </section>
  );
}
