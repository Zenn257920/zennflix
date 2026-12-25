import EmptyState from "@/components/EmptyState";
export default function LibraryPage() {
  return (
    <div className="px-[4vw] pb-10 pt-24">
      <h1 className="text-3xl font-black">Library</h1>
      <h2 className="mb-4 mt-8 text-xl font-bold">My List</h2>
      <EmptyState title="သိမ်းထားတာ မရှိသေးပါ" hint="ဇာတ်ကားကို My List ထဲ ထည့်ရင် ဒီမှာ ပေါ်လာမယ်။" />
      <h2 className="mb-4 mt-10 text-xl font-bold">Downloads</h2>
      <EmptyState title="Download လုပ်ထားတာ မရှိပါ" />
    </div>
  );
}
