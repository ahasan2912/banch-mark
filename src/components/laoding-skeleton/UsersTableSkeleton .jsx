const UsersTableSkeleton = () => {
  const rows = Array.from({ length: 10 });

  return (
    <div className="w-full text-white rounded-lg overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-[2.2fr_1fr_1.4fr_1fr_1fr_0.4fr] px-6 py-3.5 text-sm font-semibold uppercase text-white">
        <div className="py-4 font-medium text-white">User</div>
        <div className="py-4 font-medium text-white">Status</div>
        <div className="py-4 font-medium text-white">Last Active</div>
        <div className="text-center py-4 font-medium text-white">Projects</div>
        <div className="text-center py-4 font-medium text-white">Reports</div>
        <div className="text-right py-4 font-medium text-white">Actions</div>
      </div>

      {/* Skeleton Rows */}
      <div className="space-y-2">
        {rows.map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-[2.2fr_1fr_1.4fr_1fr_1fr_0.4fr] items-center px-7 py-4 bg-[#1B2434] rounded-md animate-pulse"
          >
            {/* User */}
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#26364f]" />

              <div className="space-y-2">
                <div className="h-4 w-32 rounded bg-[#26364f]" />
                <div className="h-3 w-44 rounded bg-[#223149]" />
              </div>
            </div>

            {/* Status */}
            <div>
              <div className="h-6 w-20 rounded-full bg-[#26364f]" />
            </div>

            {/* Last Active */}
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-[#26364f]" />
              <div className="h-4 w-24 rounded bg-[#26364f]" />
            </div>

            {/* Projects */}
            <div className="flex justify-center">
              <div className="h-4 w-8 rounded bg-[#26364f]" />
            </div>

            {/* Reports */}
            <div className="flex justify-center">
              <div className="h-4 w-8 rounded bg-[#26364f]" />
            </div>

            {/* Actions */}
            <div className="flex justify-end">
              <div className="h-6 w-2 rounded bg-[#26364f]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersTableSkeleton;