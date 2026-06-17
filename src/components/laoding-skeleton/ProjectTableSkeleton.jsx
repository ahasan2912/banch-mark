const ProjectTableSkeleton = () => {
    return (
        <tbody>
            {[...Array(5)].map((_, index) => (
                <tr
                    key={index}
                    className="h-12.25 border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]"
                >
                    <td className="px-3">
                        <Skeleton className="h-4 w-44" />
                    </td>
                    <td className="px-3">
                        <Skeleton className="h-4 w-28" />
                    </td>
                    <td className="px-3">
                        <Skeleton className="mx-auto h-4 w-8" />
                    </td>
                    <td className="px-3">
                        <Skeleton className="mx-auto h-4.5 w-4.5 rounded-sm" />
                    </td>
                </tr>
            ))}
        </tbody>
    );
};

const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`animate-pulse rounded bg-slate-300/80 ${className}`}
    />
  );
};

export default ProjectTableSkeleton;
