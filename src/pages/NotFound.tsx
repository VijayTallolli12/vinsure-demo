import ButtonLink from "../components/ButtonLink";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | VInsure" description="The requested VInsure page could not be found." path="/404" />
      <section className="grid min-h-[65vh] place-items-center bg-secondary px-4 py-20 text-center text-white">
        <div>
          <p className="text-sm font-black uppercase text-primary">404</p>
          <h1 className="mt-3 text-5xl font-black sm:text-7xl">Page Not Found</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/70">
            The page you are looking for may have moved. VInsure can still help you find the right health protection path.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink to="/">Back To Home</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
