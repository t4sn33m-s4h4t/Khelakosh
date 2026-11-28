import BrowseClient from "@/components/BrowseClient";

export default function BrowsePage({
  searchParams,
}: {
  searchParams: { q?: string; cat?: string };
}) {
  return (
    <BrowseClient
      initialQ={searchParams.q ?? ""}
      initialCat={searchParams.cat ?? "all"}
    />
  );
}
