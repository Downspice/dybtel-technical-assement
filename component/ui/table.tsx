"use client";

import React from "react";

interface TableProps {
  headers: string[];
  data: Record<string, any>[];
}

const Table: React.FC<TableProps> = ({ headers, data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-emerald-900/80 text-white">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className={`bg-white/40 border-b border-emerald-700 hover:bg-emerald-500/80 transition`}
            >
              {headers.map((header, j) => {
                const key = header.toLowerCase();
                return (
                  <td key={j} className="px-4 py-3 text-white font-medium">
                    {row[key]}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
