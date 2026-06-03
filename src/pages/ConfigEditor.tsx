/**
 * Configuration editor page.
 *
 * Demonstrates using the shared crypto utilities (replacing 36 CryptoJS
 * module copies) and error-handling wrappers.
 */

import { useState } from "react";
import { toast } from "sonner";
import { SectionCard } from "../components";
import { encryptAES, decryptAES, handleError } from "../utils";

export function ConfigEditor() {
  const [raw, setRaw] = useState("");
  const [key, setKey] = useState("");
  const [output, setOutput] = useState("");

  const encrypt = () => {
    try {
      if (!raw || !key) {
        toast.error("请输入配置内容和密钥");
        return;
      }
      setOutput(encryptAES(raw, key));
      toast.success("加密成功");
    } catch (err) {
      handleError(err, "AES 加密");
    }
  };

  const decrypt = () => {
    try {
      if (!raw || !key) {
        toast.error("请输入密文和密钥");
        return;
      }
      setOutput(decryptAES(raw, key));
      toast.success("解密成功");
    } catch (err) {
      handleError(err, "AES 解密");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-8 text-white">
      <div className="mx-auto max-w-3xl space-y-6">
        <SectionCard icon="fa-solid fa-gear" title="配置编辑器">
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-gray-400">密钥</label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-600 bg-gray-700 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                placeholder="输入加密密钥"
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-400">
                输入内容
              </label>
              <textarea
                rows={6}
                className="w-full rounded-lg border border-gray-600 bg-gray-700 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                placeholder="输入配置 JSON 或密文..."
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={encrypt}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                <i className="fa-solid fa-lock mr-1" />
                加密
              </button>
              <button
                onClick={decrypt}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
              >
                <i className="fa-solid fa-unlock mr-1" />
                解密
              </button>
            </div>
            {output && (
              <div>
                <label className="mb-1 block text-sm text-gray-400">
                  输出结果
                </label>
                <textarea
                  rows={6}
                  readOnly
                  className="w-full rounded-lg border border-gray-600 bg-gray-700/50 px-3 py-2 text-sm text-green-400"
                  value={output}
                />
              </div>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
