/**
 * Catch-all page for auxiliary features (activities, lottery, etc.).
 */

import { SectionCard } from "../components";

export function Other() {
  return (
    <div className="min-h-screen bg-gray-900 px-4 py-8 text-white">
      <div className="mx-auto max-w-4xl">
        <SectionCard icon="fa-solid fa-ellipsis" title="更多功能">
          <p className="text-gray-400">即将推出 — Coming Soon</p>
        </SectionCard>
      </div>
    </div>
  );
}
