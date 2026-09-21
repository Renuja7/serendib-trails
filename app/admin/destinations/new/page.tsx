import { DestinationForm } from '@/components/admin/DestinationForm';

export default function NewDestinationPage() {
  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-3xl text-forest">New destination</h2>
      <p className="mt-2 text-charcoal/70">
        Photos are picked up from <code className="rounded bg-sand px-1.5 py-0.5 text-xs">/public/images/destinations/&lt;slug&gt;.jpg</code>.
      </p>
      <div className="mt-8 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)] sm:p-8">
        <DestinationForm mode="create" />
      </div>
    </div>
  );
}
