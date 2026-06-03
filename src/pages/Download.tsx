/**
 * Download / resource page.
 *
 * Demonstrates using the shared `DataTable`, `SectionCard`,
 * `LoadingSpinner`, and `useAsyncData` to replace what was previously
 * a large page component with inlined table markup and duplicated
 * loading / error states.
 */

import { SectionCard, DataTable, LoadingSpinner } from "../components";
import type { Column } from "../components";
import { useAsyncData } from "../hooks";
import { handleError } from "../utils";

interface Resource {
  id: number;
  name: string;
  version: string;
  size: string;
  url: string;
}

const COLUMNS: Column<Resource>[] = [
  { key: "name", header: "名称" },
  { key: "version", header: "版本" },
  { key: "size", header: "大小" },
  {
    key: "action",
    header: "操作",
    render: (row) => (
      <button
        className="rounded bg-blue-600 px-3 py-1 text-xs text-white hover:bg-blue-700 transition-colors"
        onClick={() => {
          try {
            window.open(row.url, "_blank");
          } catch (err) {
            handleError(err, "下载");
          }
        }}
      >
        <i className="fa-solid fa-download mr-1" />
        下载
      </button>
    ),
  },
];

const PLACEHOLDER_DATA: Resource[] = [
  { id: 1, name: "基因觉醒客户端", version: "v2.1.0", size: "128 MB", url: "#" },
  { id: 2, name: "资源补丁包", version: "v2.1.0", size: "45 MB", url: "#" },
  { id: 3, name: "配置工具", version: "v1.3.2", size: "12 MB", url: "#" },
];

export function Download() {
  const { data, loading } = useAsyncData<Resource[]>(async () => {
    // Replace with actual API call:
    //   return apiFetch<Resource[]>("/api/resources");
    return PLACEHOLDER_DATA;
  });

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-8 text-white">
      <div className="mx-auto max-w-4xl">
        <SectionCard icon="fa-solid fa-download" title="资源下载">
          {loading ? (
            <LoadingSpinner />
          ) : (
            <DataTable
              columns={COLUMNS}
              data={data ?? []}
              rowKey={(r) => r.id}
            />
          )}
        </SectionCard>
      </div>
    </div>
  );
}
